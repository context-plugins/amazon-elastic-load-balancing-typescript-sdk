import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceSchema, type Instance } from "./instance.js";

export type ActionRegisterInstancesWithLoadBalancerRequest = {
  /** @default "RegisterInstancesWithLoadBalancer" */
  action?: "RegisterInstancesWithLoadBalancer";
  /** @default "2012-06-01" */
  version?: "2012-06-01";
  /** The name of the load balancer. */
  loadBalancerName: string;
  /** The IDs of the instances. */
  instances: Instance[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionRegisterInstancesWithLoadBalancerRequestSchema: Schema<ActionRegisterInstancesWithLoadBalancerRequest> =
  s.object<ActionRegisterInstancesWithLoadBalancerRequest>(
    {
      action: s.defaulted(
        s.literal("RegisterInstancesWithLoadBalancer"),
        "RegisterInstancesWithLoadBalancer",
      ),
      version: s.defaulted(s.literal("2012-06-01"), "2012-06-01"),
      loadBalancerName: s.string(),
      instances: s.array(s.lazy(() => instanceSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        loadBalancerName: "LoadBalancerName",
        instances: "Instances",
      },
    },
    { additionalProperties: s.json() },
  );
