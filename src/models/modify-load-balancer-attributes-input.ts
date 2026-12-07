import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { loadBalancerAttributeSchema, type LoadBalancerAttribute } from "./load-balancer-attribute.js";

export type ModifyLoadBalancerAttributesInput = {
  /** The Amazon Resource Name (ARN) of the load balancer. */
  loadBalancerArn: string;
  /** The load balancer attributes. */
  attributes: LoadBalancerAttribute[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyLoadBalancerAttributesInputSchema: Schema<ModifyLoadBalancerAttributesInput> =
  s.object<ModifyLoadBalancerAttributesInput>(
    {
      loadBalancerArn: s.string(),
      attributes: s.array(s.lazy(() => loadBalancerAttributeSchema)),
      _keysMap: {
        loadBalancerArn: "LoadBalancerArn",
        attributes: "Attributes",
      },
    },
    { additionalProperties: s.json() },
  );
