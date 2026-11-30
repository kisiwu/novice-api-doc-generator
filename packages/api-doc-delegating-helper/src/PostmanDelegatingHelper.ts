import { DelegatingHelper } from './DelegatingHelper';
import type { PostmanHelperInterface } from '@novice1/api-doc-definitions/helpers';
import { XMLObject } from '@novice1/api-doc-definitions/openapi';

export abstract class PostmanDelegatingHelper
  extends DelegatingHelper<PostmanHelperInterface>
  implements PostmanHelperInterface
{
  getFirstItem(): PostmanHelperInterface | undefined {
    return this.helper.getFirstItem();
  }
  getChildren(): Record<string, PostmanHelperInterface> {
    return this.helper.getChildren();
  }
  getAlternatives(): PostmanHelperInterface[] {
    return this.helper.getAlternatives();
  }
  hasContentType?(): boolean {
    return this.helper.hasContentType?.() || false;
  }
  getContentType?(): string | undefined {
    return this.helper.getContentType?.();
  }
  hasDescriptionType?(): boolean {
    return this.helper.hasDescriptionType?.() || false;
  }
  getDescriptionType?(): string | undefined {
    return this.helper.getDescriptionType?.();
  }
  hasXml?(): boolean {
    return this.helper.hasXml?.() || false;
  }
  getXml?(): XMLObject | undefined {
    return this.helper.getXml?.();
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
