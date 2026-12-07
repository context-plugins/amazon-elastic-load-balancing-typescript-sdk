import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SetLoadBalancerPoliciesForBackendServerInput = {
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

export const setLoadBalancerPoliciesForBackendServerInputSchema: Schema<SetLoadBalancerPoliciesForBackendServerInput> =
  s.object<SetLoadBalancerPoliciesForBackendServerInput>(
    {
      loadBalancerName: s.string(),
      instancePort: s.int(),
      policyNames: s.array(s.string()),
      _keysMap: {
        loadBalancerName: "LoadBalancerName",
        instancePort: "InstancePort",
        policyNames: "PolicyNames",
      },
    },
    { additionalProperties: s.json() },
  );
