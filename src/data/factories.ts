import { faker } from '@faker-js/faker';

export type Customer = { firstName: string; lastName: string; postalCode: string };

// Builders return valid data by default; a test overrides only what it is about:
//   buildCustomer({ firstName: '' })  -> customer without first name
export const buildCustomer = (overrides: Partial<Customer> = {}): Customer => ({
  firstName: faker.person.firstName(),
  lastName: faker.person.lastName(),
  postalCode: faker.location.zipCode(),
  ...overrides,
});
