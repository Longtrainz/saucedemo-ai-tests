import { test } from '@playwright/test';

/**
 * Wraps a page object method into `test.step`, so the HTML report and the trace show
 * "Log in as standard_user" instead of a flat list of clicks and fills.
 *
 *   @step('Log in as {0}')   -> {0}, {1}... are replaced with the method arguments
 *   @step()                  -> step title is "ClassName.methodName"
 *
 * `box: true` makes a failure point at the line in the test that called the method,
 * not at a line inside the page object.
 */
export function step(title?: string) {
  return function <This extends object, Args extends unknown[], Return>(
    method: (this: This, ...args: Args) => Promise<Return>,
    context: ClassMethodDecoratorContext<This, (this: This, ...args: Args) => Promise<Return>>,
  ) {
    return function (this: This, ...args: Args): Promise<Return> {
      const name = title
        ? title.replace(/\{(\d+)\}/g, (_, index: string) => String(args[Number(index)]))
        : `${this.constructor.name}.${String(context.name)}`;
      return test.step(name, () => method.call(this, ...args), { box: true });
    };
  };
}
