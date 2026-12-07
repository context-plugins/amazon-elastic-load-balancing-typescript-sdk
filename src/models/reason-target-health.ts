import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The reason code. If the target state is healthy, a reason code is not provided. If the target
 * state is initial, the reason code can be one of the following values: Elb.RegistrationInProgress
 * - The target is in the process of being registered with the load balancer.
 * Elb.InitialHealthChecking - The load balancer is still sending the target the minimum number of
 * health checks required to determine its health status. If the target state is unhealthy, the
 * reason code can be one of the following values: Target.ResponseCodeMismatch - The health checks
 * did not return an expected HTTP code. Target.Time
 */
export const ReasonTargetHealth = {
  ElbRegistrationInProgress: "Elb.RegistrationInProgress",
  ElbInitialHealthChecking: "Elb.InitialHealthChecking",
  TargetResponseCodeMismatch: "Target.ResponseCodeMismatch",
  TargetTimeout: "Target.Timeout",
  TargetFailedHealthChecks: "Target.FailedHealthChecks",
  TargetNotRegistered: "Target.NotRegistered",
  TargetNotInUse: "Target.NotInUse",
  TargetDeregistrationInProgress: "Target.DeregistrationInProgress",
  TargetInvalidState: "Target.InvalidState",
  TargetIpUnusable: "Target.IpUnusable",
  TargetHealthCheckDisabled: "Target.HealthCheckDisabled",
  ElbInternalError: "Elb.InternalError",
} as const;
export type ReasonTargetHealth = (typeof ReasonTargetHealth)[keyof typeof ReasonTargetHealth] | (string & {});

export const reasonTargetHealthSchema: EnumSchema<ReasonTargetHealth> =
  s.enumOf<ReasonTargetHealth>(ReasonTargetHealth);
