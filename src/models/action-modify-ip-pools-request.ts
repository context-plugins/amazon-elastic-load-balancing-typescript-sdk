import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipamPoolsSchema, type IpamPools } from "./ipam-pools.js";
import { removeIpamPoolSchema, type RemoveIpamPool } from "./remove-ipam-pool.js";

export type ActionModifyIpPoolsRequest = {
  /** @default "ModifyIpPools" */
  action?: "ModifyIpPools";
  /** @default "2015-12-01" */
  version?: "2015-12-01";
  /** The Amazon Resource Name (ARN) of the load balancer. */
  loadBalancerArn: string;
  ipamPools?: IpamPools;
  /** Remove the IP pools in use by the load balancer. */
  removeIpamPools?: RemoveIpamPool[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyIpPoolsRequestSchema: Schema<ActionModifyIpPoolsRequest> =
  s.object<ActionModifyIpPoolsRequest>(
    {
      action: s.defaulted(s.literal("ModifyIpPools"), "ModifyIpPools"),
      version: s.defaulted(s.literal("2015-12-01"), "2015-12-01"),
      loadBalancerArn: s.string(),
      ipamPools: s.optional(s.lazy(() => ipamPoolsSchema)),
      removeIpamPools: s.optional(s.array(s.lazy(() => removeIpamPoolSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        loadBalancerArn: "LoadBalancerArn",
        ipamPools: "IpamPools",
        removeIpamPools: "RemoveIpamPools",
      },
    },
    { additionalProperties: s.json() },
  );
