# @novice1/api-doc-json-helper

## 2.0.5

### Patch Changes

- Add isExclusiveMin and isExclusiveMax

## 2.0.4

### Patch Changes

- add support for json schema const and dialect

## 2.0.3

### Patch Changes

- fix return type of method getFirstItem, getChildren and getAlternatives

## 2.0.2

### Patch Changes

- Extract `PostmanJsonHelper` and `OpenAPIJsonHelper` into a dedicated `@novice1/api-doc-json-helper` dependency

## 2.0.1

### Patch Changes

- - Fix JSON schema validity check to allow schemas with an explicit `enum` property
  - Improve extendability in schema helpers by preserving subclass instances (`this`) when returning nested items

## 2.0.0

### Major Changes

- The repository is now a monorepo.

  New packages:

  - `@novice1/api-doc-definitions`: shared definitions (types and interfaces) used by the generator and the schema helpers.
  - `@novice1/api-doc-joi-helper`: the Joi schema helper.

  Changes:

  - `@novice1/api-doc-generator`:
    - The default handled schema is now JSON schema instead of Joi. The JSON schema helper is now part of this package.
    - Imports `@novice1/api-doc-definitions` and re-exports it.
  - `@novice1/api-doc-json-helper`:
    - Imports `@novice1/api-doc-definitions`.
    - This is probably the last version: the JSON schema helper now lives in, and is maintained by, `@novice1/api-doc-generator`.
  - `@novice1/api-doc-zod-helper`:
    - Imports `@novice1/api-doc-definitions`.
    - Updated `zod` from `^4.3.6` to `~4.6.7`. Zod can introduce breaking changes even in minor versions, so only patch updates are accepted.

### Patch Changes

- explicit package exports

- doc readme and dependencies

## 2.0.0-alpha.1

### Patch Changes

- doc readme and dependencies

## 2.0.0-alpha.0

### Major Changes

- The repository is now a monorepo.

  New packages:

  - `@novice1/api-doc-definitions`: shared definitions (types and interfaces) used by the generator and the schema helpers.
  - `@novice1/api-doc-joi-helper`: the Joi schema helper.

  Changes:

  - `@novice1/api-doc-generator`:
    - The default handled schema is now JSON schema instead of Joi. The JSON schema helper is now part of this package.
    - Imports `@novice1/api-doc-definitions` and re-exports it.
  - `@novice1/api-doc-json-helper`:
    - Imports `@novice1/api-doc-definitions`.
    - This is probably the last version: the JSON schema helper now lives in, and is maintained by, `@novice1/api-doc-generator`.
  - `@novice1/api-doc-zod-helper`:
    - Imports `@novice1/api-doc-definitions`.
    - Updated `zod` from `^4.3.6` to `~4.6.7`. Zod can introduce breaking changes even in minor versions, so only patch updates are accepted.
