import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionSetLoadBalancerPoliciesForBackendServerRequest = {
  /** @default "SetLoadBalancerPoliciesForBackendServer" */
  action?: "SetLoadBalancerPoliciesForBackendServer";
  /** @default "2012-06-01" */
  version?: "2012-06-01";
  /** The name of the load balancer. */
  loadBalancerName: string;
  /** The port number associated with the EC2 instance. */
  instancePort: number;
  /**
   * The names of the policies. If the list is empty, then all current polices are removed from the
   * EC2 instance.
   */
  policyNames: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionSetLoadBalancerPoliciesForBackendServerRequestSchema: Schema<ActionSetLoadBalancerPoliciesForBackendServerRequest> =
  s.object<ActionSetLoadBalancerPoliciesForBackendServerRequest>(
    {
      action: s.defaulted(
        s.literal("SetLoadBalancerPoliciesForBackendServer"),
        "SetLoadBalancerPoliciesForBackendServer",
      ),
      version: s.defaulted(s.literal("2012-06-01"), "2012-06-01"),
      loadBalancerName: s.string(),
      instancePort: s.int(),
      policyNames: s.array(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        loadBalancerName: "LoadBalancerName",
        instancePort: "InstancePort",
        policyNames: "PolicyNames",
      },
    },
    { additionalProperties: s.json() },
  );
