import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { loadBalancerTypeSchema, type LoadBalancerType } from "./load-balancer-type.js";

export type DescribeSslPoliciesInput = {
  /** The names of the policies. */
  names?: string[];
  /** The marker for the next set of results. (You received this marker from a previous call.) */
  marker?: string;
  /** The maximum number of results to return with this call. */
  pageSize?: number;
  /** The type of load balancer. The default lists the SSL policies for all load balancers. */
  loadBalancerType?: LoadBalancerType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeSslPoliciesInputSchema: Schema<DescribeSslPoliciesInput> =
  s.object<DescribeSslPoliciesInput>(
    {
      names: s.optional(s.array(s.string())),
      marker: s.optional(s.string()),
      pageSize: s.optional(s.int()),
      loadBalancerType: s.optional(s.lazy(() => loadBalancerTypeSchema)),
      _keysMap: {
        names: "Names",
        marker: "Marker",
        pageSize: "PageSize",
        loadBalancerType: "LoadBalancerType",
      },
    },
    { additionalProperties: s.json() },
  );
