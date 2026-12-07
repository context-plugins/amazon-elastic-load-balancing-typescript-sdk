import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  policyAttributeTypeDescriptionSchema,
  type PolicyAttributeTypeDescription,
} from "./policy-attribute-type-description.js";

export type PolicyTypeDescription = {
  /** The name of the policy type. */
  policyTypeName?: string;
  /** A description of the policy type. */
  description?: string;
  /**
   * The description of the policy attributes associated with the policies defined by Elastic Load
   * Balancing.
   */
  policyAttributeTypeDescriptions?: PolicyAttributeTypeDescription[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policyTypeDescriptionSchema: Schema<PolicyTypeDescription> = s.object<PolicyTypeDescription>(
  {
    policyTypeName: s.optional(s.string()),
    description: s.optional(s.string()),
    policyAttributeTypeDescriptions: s.optional(s.array(s.lazy(() => policyAttributeTypeDescriptionSchema))),
    _keysMap: {
      policyTypeName: "PolicyTypeName",
      description: "Description",
      policyAttributeTypeDescriptions: "PolicyAttributeTypeDescriptions",
    },
  },
  { additionalProperties: s.json() },
);
