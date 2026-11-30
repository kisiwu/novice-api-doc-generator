# @novice1/api-doc-delegating-helper

Delegating helpers for `@novice1/api-doc-generator` that forward calls to the appropriate underlying helper based on the context.

## Table of contents

- [Installation](#installation)
- [Usage](#usage)
- [OpenAPI](#openapi)
- [Postman](#postman)
- [References](#references)

## Installation

```bash
npm install @novice1/api-doc-delegating-helper @novice1/api-doc-generator
```

The examples below also use [`@novice1/routing`](https://www.npmjs.com/package/@novice1/routing).

## Usage

Give the helper matching your generator to its constructor through the `helperClass` option:

| Generator | Helper                    | Specification                                                                                                  | Reference                                                                                       |
| --------- | ------------------------- | -------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `OpenAPI` | `OpenAPIDelegatingHelper` | [OpenAPI Specification 3.1.0](https://spec.openapis.org/oas/v3.1.0)                                            | [API](https://kisiwu.github.io/novice-api-doc-generator/latest/modules/generators_openapi.html) |
| `Postman` | `PostmanDelegatingHelper` | [Postman Collection Format v2.1.0](https://schema.postman.com/collection/json/v2.1.0/draft-07/docs/index.html) | [API](https://kisiwu.github.io/novice-api-doc-generator/latest/modules/generators_postman.html) |

## OpenAPI

```ts
import { OpenAPIDelegatingHelper } from '@novice1/api-doc-delegating-helper';
import { OpenAPI } from '@novice1/api-doc-generator';
import { OpenAPIJsonHelper } from '@novice1/api-doc-json-helper';
import routing from '@novice1/routing';

/**
 * Custom delegating helper for OpenAPI that resolves the appropriate helper.
 */
class MyHelper extends OpenAPIDelegatingHelper {
  resolveHelpers() {
    return {
      // define additional helpers here if needed
      helpers: new Set([]),
      // fallback helper if no other helpers are valid
      fallbackHelper: OpenAPIJsonHelper,
    };
  }
}

const openapi = new OpenAPI({
  helperClass: MyHelper,
  helperSchemaProperty: 'schema',
});

const router = routing().get(
  {
    name: 'Main app',
    path: '/app',
    auth: true,
    tags: ['default'],
    parameters: {
      schema: {
        query: {
          $schema: 'http://json-schema.org/draft-07/schema#',
          type: 'object',
          properties: {
            version: {
              type: 'string',
              description: 'version number',
              enum: ['1', '2', '3'],
              default: '2',
              nullable: true,
            },
          },
        },
      },
    },
  },
  function (req, res) {
    res.json(req.query.version);
  }
);

// ...
```

## Postman

```ts
import { PostmanDelegatingHelper } from '@novice1/api-doc-delegating-helper';
import { Postman } from '@novice1/api-doc-generator';
import { PostmanJsonHelper } from '@novice1/api-doc-json-helper';
import routing from '@novice1/routing';

/**
 * Custom delegating helper for Postman that resolves the appropriate helper.
 */
class MyHelper extends PostmanDelegatingHelper {
  resolveHelpers() {
    return {
      // define additional helpers here if needed
      helpers: new Set([]),
      // fallback helper if no other helpers are valid
      fallbackHelper: PostmanJsonHelper,
    };
  }
}

const postman = new Postman({
  helperClass: MyHelper,
  helperSchemaProperty: 'schema',
});

const router = routing().get(
  {
    name: 'Main app',
    path: '/app',
    auth: true,
    tags: ['default'],
    parameters: {
      schema: {
        query: {
          $schema: 'http://json-schema.org/draft-07/schema#',
          type: 'object',
          properties: {
            version: {
              type: 'string',
              description: 'version number',
              enum: ['1', '2', '3'],
              default: '2',
              nullable: true,
            },
          },
        },
      },
    },
  },
  function (req, res) {
    res.json(req.query.version);
  }
);

// ...
```

## References

- [@novice1/api-doc-generator](https://kisiwu.github.io/novice-api-doc-generator/latest/)
- [@novice1/routing](https://www.npmjs.com/package/@novice1/routing)
- [OpenAPI Specification](https://swagger.io/specification/)
- [Postman Collection Format v2.1.0](https://schema.postman.com/collection/json/v2.1.0/draft-07/docs/index.html)
