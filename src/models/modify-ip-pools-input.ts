import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipamPoolsSchema, type IpamPools } from "./ipam-pools.js";
import { removeIpamPoolSchema, type RemoveIpamPool } from "./remove-ipam-pool.js";

export type ModifyIpPoolsInput = {
  /** The Amazon Resource Name (ARN) of the load balancer. */
  loadBalancerArn: string;
  ipamPools?: IpamPools;
  /** Remove the IP pools in use by the load balancer. */
  removeIpamPools?: RemoveIpamPool[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyIpPoolsInputSchema: Schema<ModifyIpPoolsInput> = s.object<ModifyIpPoolsInput>(
  {
    loadBalancerArn: s.string(),
    ipamPools: s.optional(s.lazy(() => ipamPoolsSchema)),
    removeIpamPools: s.optional(s.array(s.lazy(() => removeIpamPoolSchema))),
    _keysMap: {
      loadBalancerArn: "LoadBalancerArn",
      ipamPools: "IpamPools",
      removeIpamPools: "RemoveIpamPools",
    },
  },
  { additionalProperties: s.json() },
);
