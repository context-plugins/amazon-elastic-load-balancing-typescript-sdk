import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  policyAttributeDescriptionSchema,
  type PolicyAttributeDescription,
} from "./policy-attribute-description.js";

export type PolicyDescription = {
  /** The name of the policy. */
  policyName?: string;
  /** The name of the policy type. */
  policyTypeName?: string;
  /** The policy attributes. */
  policyAttributeDescriptions?: PolicyAttributeDescription[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policyDescriptionSchema: Schema<PolicyDescription> = s.object<PolicyDescription>(
  {
    policyName: s.optional(s.string()),
    policyTypeName: s.optional(s.string()),
    policyAttributeDescriptions: s.optional(s.array(s.lazy(() => policyAttributeDescriptionSchema))),
    _keysMap: {
      policyName: "PolicyName",
      policyTypeName: "PolicyTypeName",
      policyAttributeDescriptions: "PolicyAttributeDescriptions",
    },
  },
  { additionalProperties: s.json() },
);
