import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sslPolicySchema, type SslPolicy } from "./ssl-policy.js";

export type DescribeSslPoliciesOutput = {
  /** Information about the security policies. */
  sslPolicies?: SslPolicy[];
  /**
   * If there are additional results, this is the marker for the next set of results. Otherwise,
   * this is null.
   */
  nextMarker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeSslPoliciesOutputSchema: Schema<DescribeSslPoliciesOutput> =
  s.object<DescribeSslPoliciesOutput>(
    {
      sslPolicies: s.optional(s.array(s.lazy(() => sslPolicySchema))),
      nextMarker: s.optional(s.string()),
      _keysMap: {
        sslPolicies: "SslPolicies",
        nextMarker: "NextMarker",
      },
    },
    { additionalProperties: s.json() },
  );
