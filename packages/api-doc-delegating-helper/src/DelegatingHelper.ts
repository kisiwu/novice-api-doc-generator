import type { OpenAPIHelperInterface, PostmanHelperInterface } from '@novice1/api-doc-definitions/helpers';

export abstract class DelegatingHelper<T extends OpenAPIHelperInterface | PostmanHelperInterface> {
  protected helper: T;

  constructor(args: { isRoot?: boolean; value: unknown }) {
    const { helpers, fallbackHelper } = this.resolveHelpers();

    let tmp: T | undefined;

    for (const HelperClass of helpers) {
      const candidate = new HelperClass({ ...args });
      if (candidate.isValid()) {
        tmp = candidate;
        break;
      }
    }

    this.helper = tmp ?? new fallbackHelper({ ...args });
  }

  /**
   * Resolves the set of helper classes and the fallback helper to use.
   * @returns An object containing the set of helper classes and the fallback helper.
   */
  abstract resolveHelpers(): {
    helpers: Set<new (args: { isRoot?: boolean; value: unknown }) => T>;
    fallbackHelper: new (args: { isRoot?: boolean; value: unknown }) => T;
  };
}
