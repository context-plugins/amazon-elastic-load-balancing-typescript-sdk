import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionEnableAvailabilityZonesForLoadBalancerRequest = {
  /** @default "EnableAvailabilityZonesForLoadBalancer" */
  action?: "EnableAvailabilityZonesForLoadBalancer";
  /** @default "2012-06-01" */
  version?: "2012-06-01";
  /** The name of the load balancer. */
  loadBalancerName: string;
  /** The Availability Zones. These must be in the same region as the load balancer. */
  availabilityZones: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionEnableAvailabilityZonesForLoadBalancerRequestSchema: Schema<ActionEnableAvailabilityZonesForLoadBalancerRequest> =
  s.object<ActionEnableAvailabilityZonesForLoadBalancerRequest>(
    {
      action: s.defaulted(
        s.literal("EnableAvailabilityZonesForLoadBalancer"),
        "EnableAvailabilityZonesForLoadBalancer",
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
