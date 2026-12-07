import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDisableAvailabilityZonesForLoadBalancerRequest = {
  /** @default "DisableAvailabilityZonesForLoadBalancer" */
  action?: "DisableAvailabilityZonesForLoadBalancer";
  /** @default "2012-06-01" */
  version?: "2012-06-01";
  /** The name of the load balancer. */
  loadBalancerName: string;
  /** The Availability Zones. */
  availabilityZones: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDisableAvailabilityZonesForLoadBalancerRequestSchema: Schema<ActionDisableAvailabilityZonesForLoadBalancerRequest> =
  s.object<ActionDisableAvailabilityZonesForLoadBalancerRequest>(
    {
      action: s.defaulted(
        s.literal("DisableAvailabilityZonesForLoadBalancer"),
        "DisableAvailabilityZonesForLoadBalancer",
      ),
      version: s.defaulted(s.literal("2012-06-01"), "2012-06-01"),
      loadBalancerName: s.string(),
      availabilityZones: s.array(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        loadBalancerName: "LoadBalancerName",
        availabilityZones: "AvailabilityZones",
      },
    },
    { additionalProperties: s.json() },
  );
