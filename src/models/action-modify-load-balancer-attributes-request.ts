import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { loadBalancerAttributeSchema, type LoadBalancerAttribute } from "./load-balancer-attribute.js";

export type ActionModifyLoadBalancerAttributesRequest = {
  /** @default "ModifyLoadBalancerAttributes" */
  action?: "ModifyLoadBalancerAttributes";
  /** @default "2015-12-01" */
  version?: "2015-12-01";
  /** The Amazon Resource Name (ARN) of the load balancer. */
  loadBalancerArn: string;
  /** The load balancer attributes. */
  attributes: LoadBalancerAttribute[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyLoadBalancerAttributesRequestSchema: Schema<ActionModifyLoadBalancerAttributesRequest> =
  s.object<ActionModifyLoadBalancerAttributesRequest>(
    {
      action: s.defaulted(s.literal("ModifyLoadBalancerAttributes"), "ModifyLoadBalancerAttributes"),
      version: s.defaulted(s.literal("2015-12-01"), "2015-12-01"),
      loadBalancerArn: s.string(),
      attributes: s.array(s.lazy(() => loadBalancerAttributeSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        loadBalancerArn: "LoadBalancerArn",
        attributes: "Attributes",
      },
    },
    { additionalProperties: s.json() },
  );
