import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TargetGroupAttribute = {
  /**
   * The name of the attribute. The following attributes are supported by all load balancers:
   * deregistration_delay.timeout_seconds - The amount of time, in seconds, for Elastic Load
   * Balancing to wait before changing the state of a deregistering target from draining to unused.
   * The range is 0-3600 seconds. The default value is 300 seconds. If the target is a Lambda
   * function, this attribute is not supported. stickiness.enabled - Indicates whether target
   * stickiness is enabled. The value is true or false. The default is false. stickiness.type -
   * Indicates the type of stickiness. The possible values are:
   */
  key?: string;
  /** The value of the attribute. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const targetGroupAttributeSchema: Schema<TargetGroupAttribute> = s.object<TargetGroupAttribute>(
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
