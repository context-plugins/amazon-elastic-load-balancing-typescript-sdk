import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteLoadBalancerListenersRequest = {
  /** @default "DeleteLoadBalancerListeners" */
  action?: "DeleteLoadBalancerListeners";
  /** @default "2012-06-01" */
  version?: "2012-06-01";
  /** The name of the load balancer. */
  loadBalancerName: string;
  /** The client port numbers of the listeners. */
  loadBalancerPorts: number[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteLoadBalancerListenersRequestSchema: Schema<ActionDeleteLoadBalancerListenersRequest> =
  s.object<ActionDeleteLoadBalancerListenersRequest>(
    {
      action: s.defaulted(s.literal("DeleteLoadBalancerListeners"), "DeleteLoadBalancerListeners"),
      version: s.defaulted(s.literal("2012-06-01"), "2012-06-01"),
      loadBalancerName: s.string(),
      loadBalancerPorts: s.array(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        loadBalancerName: "LoadBalancerName",
        loadBalancerPorts: "LoadBalancerPorts",
      },
    },
    { additionalProperties: s.json() },
  );
