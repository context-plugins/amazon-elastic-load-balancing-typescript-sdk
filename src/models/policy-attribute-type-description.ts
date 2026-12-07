import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PolicyAttributeTypeDescription = {
  /** The name of the attribute. */
  attributeName?: string;
  /** The type of the attribute. For example, Boolean or Integer. */
  attributeType?: string;
  /** A description of the attribute. */
  description?: string;
  /** The default value of the attribute, if applicable. */
  defaultValue?: string;
  /**
   * The cardinality of the attribute. Valid values: ONE(1) : Single value required
   * ZERO_OR_ONE(0..1) : Up to one value is allowed ZERO_OR_MORE(0..*) : Optional. Multiple values
   * are allowed ONE_OR_MORE(1..*0) : Required. Multiple values are allowed
   */
  cardinality?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policyAttributeTypeDescriptionSchema: Schema<PolicyAttributeTypeDescription> =
  s.object<PolicyAttributeTypeDescription>(
    {
      attributeName: s.optional(s.string()),
      attributeType: s.optional(s.string()),
      description: s.optional(s.string()),
      defaultValue: s.optional(s.string()),
      cardinality: s.optional(s.string()),
      _keysMap: {
        attributeName: "AttributeName",
        attributeType: "AttributeType",
        description: "Description",
        defaultValue: "DefaultValue",
        cardinality: "Cardinality",
      },
    },
    { additionalProperties: s.json() },
  );
