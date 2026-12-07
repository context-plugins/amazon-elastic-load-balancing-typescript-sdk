import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of target that you must specify when registering targets with this target group. The
 * possible values are instance (register targets by instance ID), ip (register targets by IP
 * address), lambda (register a single Lambda function as a target), or alb (register a single
 * Application Load Balancer as a target).
 */
export const TargetTypeTargetGroup = {
  Instance: "instance",
  Ip: "ip",
  Lambda: "lambda",
  Alb: "alb",
} as const;
export type TargetTypeTargetGroup =
  | (typeof TargetTypeTargetGroup)[keyof typeof TargetTypeTargetGroup]
  | (string & {});

export const targetTypeTargetGroupSchema: EnumSchema<TargetTypeTargetGroup> =
  s.enumOf<TargetTypeTargetGroup>(TargetTypeTargetGroup);
