import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policyDescriptionSchema, type PolicyDescription } from "./policy-description.js";

export type DescribeLoadBalancerPoliciesOutput = {
  /** Information about the policies. */
  policyDescriptions?: PolicyDescription[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeLoadBalancerPoliciesOutputSchema: Schema<DescribeLoadBalancerPoliciesOutput> =
  s.object<DescribeLoadBalancerPoliciesOutput>(
    {
      policyDescriptions: s.optional(s.array(s.lazy(() => policyDescriptionSchema))),
      _keysMap: {
        policyDescriptions: "PolicyDescriptions",
      },
    },
    { additionalProperties: s.json() },
  );
