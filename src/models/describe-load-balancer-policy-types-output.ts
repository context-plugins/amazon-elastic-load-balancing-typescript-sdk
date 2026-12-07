import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policyTypeDescriptionSchema, type PolicyTypeDescription } from "./policy-type-description.js";

export type DescribeLoadBalancerPolicyTypesOutput = {
  /** Information about the policy types. */
  policyTypeDescriptions?: PolicyTypeDescription[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeLoadBalancerPolicyTypesOutputSchema: Schema<DescribeLoadBalancerPolicyTypesOutput> =
  s.object<DescribeLoadBalancerPolicyTypesOutput>(
    {
      policyTypeDescriptions: s.optional(s.array(s.lazy(() => policyTypeDescriptionSchema))),
      _keysMap: {
        policyTypeDescriptions: "PolicyTypeDescriptions",
      },
    },
    { additionalProperties: s.json() },
  );
