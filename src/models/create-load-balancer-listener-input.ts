import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  elasticloadbalancingListenerSchema,
  type ElasticloadbalancingListener,
} from "./elasticloadbalancing-listener.js";

export type CreateLoadBalancerListenerInput = {
  /** The name of the load balancer. */
  loadBalancerName: string;
  /** The listeners. */
  listeners: ElasticloadbalancingListener[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createLoadBalancerListenerInputSchema: Schema<CreateLoadBalancerListenerInput> =
  s.object<CreateLoadBalancerListenerInput>(
    {
      loadBalancerName: s.string(),
      listeners: s.array(s.lazy(() => elasticloadbalancingListenerSchema)),
      _keysMap: {
        loadBalancerName: "LoadBalancerName",
        listeners: "Listeners",
      },
    },
    { additionalProperties: s.json() },
  );
