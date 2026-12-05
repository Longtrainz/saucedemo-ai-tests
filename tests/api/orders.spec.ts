import { expect, test } from '@playwright/test';
import { Client } from 'pg';
import { z } from 'zod';
import { shopApiEnv } from '../../src/config/shopApiEnv';

// Response fields and prices come from the Shop API OpenAPI contract and README.
const orderSchema = z.object({
  id: z.number().int().positive(),
  customerId: z.number().int().positive(),
  items: z.array(
    z.object({
      productId: z.number().int().positive(),
      quantity: z.number().int().min(1).max(99),
      unitPriceCents: z.number().int().nonnegative(),
      lineTotalCents: z.number().int().nonnegative(),
    }),
  ),
  totalCents: z.number().int().nonnegative(),
});

const expectedItems = [
  { productId: 1, quantity: 2, unitPriceCents: 2999, lineTotalCents: 5998 },
  { productId: 2, quantity: 1, unitPriceCents: 999, lineTotalCents: 999 },
];

function databasePassword(): string {
  if (!shopApiEnv.SHOP_DB_PASSWORD) throw new Error('Set SHOP_DB_PASSWORD to run the Shop API test');
  return shopApiEnv.SHOP_DB_PASSWORD;
}

function createdId(body: unknown): number | undefined {
  const parsed = z.object({ id: z.number().int().positive() }).safeParse(body);
  return parsed.success ? parsed.data.id : undefined;
}

function newOrderId(body: unknown, existingIds: Set<number>): number | undefined {
  const id = createdId(body);
  return id !== undefined && !existingIds.has(id) ? id : undefined;
}

async function deleteCreatedOrder(db: Client, id: number | undefined): Promise<void> {
  if (id === undefined) return;
  await db.query('BEGIN');
  try {
    await db.query('DELETE FROM order_items WHERE order_id = $1', [id]);
    await db.query('DELETE FROM orders WHERE id = $1', [id]);
    await db.query('COMMIT');
  } catch (error) {
    await db.query('ROLLBACK');
    throw error;
  }
}

test('creates and retrieves an order with persisted items', async ({ request }) => {
  const db = new Client({
    host: shopApiEnv.SHOP_DB_HOST,
    port: shopApiEnv.SHOP_DB_PORT,
    user: shopApiEnv.SHOP_DB_USER,
    password: databasePassword(),
    database: shopApiEnv.SHOP_DB_NAME,
  });
  await db.connect();
  let createdOrderId: number | undefined;

  try {
    const existingOrders = await db.query<{ id: number }>('SELECT id FROM orders');
    const existingIds = new Set(existingOrders.rows.map(({ id }) => id));

    const createResponse = await request.post('/orders', {
      data: {
        customerId: 1,
        items: [
          { productId: 1, quantity: 2 },
          { productId: 2, quantity: 1 },
        ],
      },
    });
    const createBody: unknown = await createResponse.json();
    createdOrderId = newOrderId(createBody, existingIds);

    expect(createResponse.status()).toBe(201);
    const created = orderSchema.parse(createBody);
    expect(existingIds.has(created.id), 'POST must return a new order ID').toBe(false);
    expect(created.customerId).toBe(1);
    expect(created.items).toEqual(expect.arrayContaining(expectedItems));
    expect(created.items).toHaveLength(2);
    expect(created.totalCents).toBe(6997);

    const getResponse = await request.get(`/orders/${created.id}`);
    expect(getResponse.status()).toBe(200);
    const fetched = orderSchema.parse(await getResponse.json());
    expect(fetched).toEqual(created);

    const orderRows = await db.query<{ id: number; customer_id: number }>(
      'SELECT id, customer_id FROM orders WHERE id = $1',
      [created.id],
    );
    expect(orderRows.rows).toEqual([{ id: created.id, customer_id: 1 }]);

    const itemRows = await db.query<{
      product_id: number;
      quantity: number;
      unit_price_cents: number;
      line_total_cents: number;
    }>(
      'SELECT product_id, quantity, unit_price_cents, quantity * unit_price_cents AS line_total_cents FROM order_items WHERE order_id = $1 ORDER BY product_id',
      [created.id],
    );
    expect(itemRows.rows).toEqual([
      { product_id: 1, quantity: 2, unit_price_cents: 2999, line_total_cents: 5998 },
      { product_id: 2, quantity: 1, unit_price_cents: 999, line_total_cents: 999 },
    ]);
  } finally {
    try {
      await deleteCreatedOrder(db, createdOrderId);
    } finally {
      await db.end();
    }
  }
});
