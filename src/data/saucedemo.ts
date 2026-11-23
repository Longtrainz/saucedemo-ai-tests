export type Credentials = { username: string; password: string };

// `satisfies` checks every value against Credentials but keeps the exact keys,
// so USERS.lockedOut autocompletes and USERS.typo is a compile error
export const USERS = {
  standard: { username: 'standard_user', password: 'secret_sauce' },
  lockedOut: { username: 'locked_out_user', password: 'secret_sauce' },
} satisfies Record<string, Credentials>;

export type Product = { name: string; price: number };

export const PRODUCTS = {
  backpack: { name: 'Sauce Labs Backpack', price: 29.99 },
  bikeLight: { name: 'Sauce Labs Bike Light', price: 9.99 },
  boltTShirt: { name: 'Sauce Labs Bolt T-Shirt', price: 15.99 },
  fleeceJacket: { name: 'Sauce Labs Fleece Jacket', price: 49.99 },
} satisfies Record<string, Product>;

// `as const` object + derived union type: a lighter alternative to enum.
// SortOption.PriceAsc is the value 'lohi', and the type SortOption is 'az' | 'za' | 'lohi' | 'hilo'
export const SortOption = {
  NameAsc: 'az',
  NameDesc: 'za',
  PriceAsc: 'lohi',
  PriceDesc: 'hilo',
} as const;
export type SortOption = (typeof SortOption)[keyof typeof SortOption];
