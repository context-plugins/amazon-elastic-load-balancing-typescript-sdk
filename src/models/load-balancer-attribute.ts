import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LoadBalancerAttribute = {
  /**
   * The name of the attribute. The following attributes are supported by all load balancers:
   * deletion_protection.enabled - Indicates whether deletion protection is enabled. The value is
   * true or false. The default is false. load_balancing.cross_zone.enabled - Indicates whether
   * cross-zone load balancing is enabled. The possible values are true and false. The default for
   * Network Load Balancers and Gateway Load Balancers is false. The default for Application Load
   * Balancers is true, and can't be changed. The following attributes are supported by both
   * Application Load Balancers and Network Load Balancer
   */
  key?: string;
  /** The value of the attribute. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loadBalancerAttributeSchema: Schema<LoadBalancerAttribute> = s.object<LoadBalancerAttribute>(
  {
    key: s.optional(s.string()),
    value: s.optional(s.string()),
    _keysMap: {
      key: "Key",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
