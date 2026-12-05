import type { BaseHelperInterface } from '../../base-helper';
import type {
  AdditionalProperties,
  DiscriminatorObject,
  EncodingObject,
  ExampleObject,
  ReferenceObject,
  SchemaObject,
  XMLObject,
} from './definitions';

export interface OpenAPIHelperInterface extends BaseHelperInterface {
  // required
  getFirstItem(): OpenAPIHelperInterface | undefined;
  getChildren(): Record<string, OpenAPIHelperInterface>;
  getAlternatives(): OpenAPIHelperInterface[];

  // optionals
  isExclusiveMin?(): boolean;
  isExclusiveMax?(): boolean;
  hasStyle?(): boolean;
  getStyle?(): string | undefined;
  hasAdditionalProperties?(): boolean;
  getAdditionalProperties?(): AdditionalProperties | undefined;
  hasRef?(): boolean;
  getRef?(): string | undefined;
  hasDiscriminator?(): boolean;
  getDiscriminator?(): DiscriminatorObject | undefined;
  hasXml?(): boolean;
  getXml?(): XMLObject | undefined;
  hasExamples?(): boolean;
  getExamples?(): Record<string, ExampleObject | ReferenceObject> | undefined;
  hasEncoding?(): boolean;
  getEncoding?(): Record<string, EncodingObject> | undefined;
  getAnyOf?(): SchemaObject[] | undefined;
  getConst?(): unknown | undefined;
  getSchemaDialect?(): string | undefined;
}
