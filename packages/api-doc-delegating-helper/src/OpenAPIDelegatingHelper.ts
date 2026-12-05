import { DelegatingHelper } from './DelegatingHelper';
import type { OpenAPIHelperInterface } from '@novice1/api-doc-definitions/helpers';
import {
  AdditionalProperties,
  DiscriminatorObject,
  XMLObject,
  ExampleObject,
  ReferenceObject,
  EncodingObject,
  SchemaObject,
} from '@novice1/api-doc-definitions/openapi';

export abstract class OpenAPIDelegatingHelper
  extends DelegatingHelper<OpenAPIHelperInterface>
  implements OpenAPIHelperInterface
{
  getFirstItem(): OpenAPIHelperInterface | undefined {
    return this.helper.getFirstItem();
  }
  getChildren(): Record<string, OpenAPIHelperInterface> {
    return this.helper.getChildren();
  }
  getAlternatives(): OpenAPIHelperInterface[] {
    return this.helper.getAlternatives();
  }
  isExclusiveMin?(): boolean {
    return this.helper.isExclusiveMin?.() || false;
  }
  isExclusiveMax?(): boolean {
    return this.helper.isExclusiveMax?.() || false;
  }
  hasStyle?(): boolean {
    return this.helper.hasStyle?.() || false;
  }
  getStyle?(): string | undefined {
    return this.helper.getStyle?.();
  }
  hasAdditionalProperties?(): boolean {
    return this.helper.hasAdditionalProperties?.() || false;
  }
  getAdditionalProperties?(): AdditionalProperties | undefined {
    return this.helper.getAdditionalProperties?.();
  }
  hasRef?(): boolean {
    return this.helper.hasRef?.() || false;
  }
  getRef?(): string | undefined {
    return this.helper.getRef?.();
  }
  hasDiscriminator?(): boolean {
    return this.helper.hasDiscriminator?.() || false;
  }
  getDiscriminator?(): DiscriminatorObject | undefined {
    return this.helper.getDiscriminator?.();
  }
  hasXml?(): boolean {
    return this.helper.hasXml?.() || false;
  }
  getXml?(): XMLObject | undefined {
    return this.helper.getXml?.();
  }
  hasExamples?(): boolean {
    return this.helper.hasExamples?.() || false;
  }
  getExamples?(): Record<string, ExampleObject | ReferenceObject> | undefined {
    return this.helper.getExamples?.();
  }
  hasEncoding?(): boolean {
    return this.helper.hasEncoding?.() || false;
  }
  getEncoding?(): Record<string, EncodingObject> | undefined {
    return this.helper.getEncoding?.();
  }
  getAnyOf?(): SchemaObject[] | undefined {
    return this.helper.getAnyOf?.();
  }
  getConst?(): unknown | undefined {
    return this.helper.getConst?.();
  }
  getSchemaDialect?(): string | undefined {
    return this.helper.getSchemaDialect?.();
  }
  isValid(): boolean {
    return this.helper.isValid();
  }
  getType(): string {
    return this.helper.getType();
  }
  getDescription(): string {
    return this.helper.getDescription();
  }
  isRequired(): boolean {
    return this.helper.isRequired();
  }
  isUnique(): boolean {
    return this.helper.isUnique();
  }
  hasDefaultValue(): boolean {
    return this.helper.hasDefaultValue();
  }
  getDefaultValue(): unknown {
    return this.helper.getDefaultValue();
  }
  hasExampleValue(): boolean {
    return this.helper.hasExampleValue();
  }
  getExampleValue(): unknown {
    return this.helper.getExampleValue();
  }
  isDeprecated(): boolean {
    return this.helper.isDeprecated();
  }
  allowsEmptyValue(): boolean {
    return this.helper.allowsEmptyValue();
  }
  getEnum(): unknown[] {
    return this.helper.getEnum();
  }
  hasMin(): boolean {
    return this.helper.hasMin();
  }
  hasMax(): boolean {
    return this.helper.hasMax();
  }
  getMin(): number | undefined {
    return this.helper.getMin();
  }
  getMax(): number | undefined {
    return this.helper.getMax();
  }
  getUnit(): string {
    return this.helper.getUnit();
  }
}
