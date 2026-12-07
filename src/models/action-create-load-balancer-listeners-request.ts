import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  elasticloadbalancingListenerSchema,
  type ElasticloadbalancingListener,
} from "./elasticloadbalancing-listener.js";

export type ActionCreateLoadBalancerListenersRequest = {
  /** @default "CreateLoadBalancerListeners" */
  action?: "CreateLoadBalancerListeners";
  /** @default "2012-06-01" */
  version?: "2012-06-01";
  /** The name of the load balancer. */
  loadBalancerName: string;
  /** The listeners. */
  listeners: ElasticloadbalancingListener[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateLoadBalancerListenersRequestSchema: Schema<ActionCreateLoadBalancerListenersRequest> =
  s.object<ActionCreateLoadBalancerListenersRequest>(
    {
      action: s.defaulted(s.literal("CreateLoadBalancerListeners"), "CreateLoadBalancerListeners"),
      version: s.defaulted(s.literal("2012-06-01"), "2012-06-01"),
      loadBalancerName: s.string(),
      listeners: s.array(s.lazy(() => elasticloadbalancingListenerSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        loadBalancerName: "LoadBalancerName",
        listeners: "Listeners",
      },
    },
    { additionalProperties: s.json() },
  );
