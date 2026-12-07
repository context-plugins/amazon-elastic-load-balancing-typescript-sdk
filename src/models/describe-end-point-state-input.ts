import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceSchema, type Instance } from "./instance.js";

export type DescribeEndPointStateInput = {
  /** The name of the load balancer. */
  loadBalancerName: string;
  /** The IDs of the instances. */
  instances?: Instance[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeEndPointStateInputSchema: Schema<DescribeEndPointStateInput> =
  s.object<DescribeEndPointStateInput>(
    {
      loadBalancerName: s.string(),
      instances: s.optional(s.array(s.lazy(() => instanceSchema))),
      _keysMap: {
        loadBalancerName: "LoadBalancerName",
        instances: "Instances",
      },
    },
    { additionalProperties: s.json() },
  );
