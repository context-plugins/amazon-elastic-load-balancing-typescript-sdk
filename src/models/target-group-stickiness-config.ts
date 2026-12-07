import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TargetGroupStickinessConfig = {
  /** Indicates whether target group stickiness is enabled. */
  enabled?: boolean;
  /**
   * [Application Load Balancers] The time period, in seconds, during which requests from a client
   * should be routed to the same target group. The range is 1-604800 seconds (7 days). You must
   * specify this value when enabling target group stickiness.
   */
  durationSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const targetGroupStickinessConfigSchema: Schema<TargetGroupStickinessConfig> =
  s.object<TargetGroupStickinessConfig>(
    {
      enabled: s.optional(s.boolean()),
      durationSeconds: s.optional(s.int()),
      _keysMap: {
        enabled: "Enabled",
        durationSeconds: "DurationSeconds",
      },
    },
    { additionalProperties: s.json() },
  );
