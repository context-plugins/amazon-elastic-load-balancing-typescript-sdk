import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteLoadBalancerListenerInput = {
  /** The name of the load balancer. */
  loadBalancerName: string;
  /** The client port numbers of the listeners. */
  loadBalancerPorts: number[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteLoadBalancerListenerInputSchema: Schema<DeleteLoadBalancerListenerInput> =
  s.object<DeleteLoadBalancerListenerInput>(
    {
      loadBalancerName: s.string(),
      loadBalancerPorts: s.array(s.int()),
      _keysMap: {
        loadBalancerName: "LoadBalancerName",
        loadBalancerPorts: "LoadBalancerPorts",
      },
    },
    { additionalProperties: s.json() },
  );
