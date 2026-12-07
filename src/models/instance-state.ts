import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InstanceState = {
  /** The ID of the instance. */
  instanceId?: string;
  /** The current state of the instance. Valid values: InService | OutOfService | Unknown */
  state?: string;
  /**
   * Information about the cause of OutOfService instances. Specifically, whether the cause is
   * Elastic Load Balancing or the instance. Valid values: ELB | Instance | N/A
   */
  reasonCode?: string;
  /**
   * A description of the instance state. This string can contain one or more of the following
   * messages. N/A A transient error occurred. Please try again later. Instance has failed at least
   * the UnhealthyThreshold number of health checks consecutively. Instance has not passed the
   * configured HealthyThreshold number of health checks consecutively. Instance registration is
   * still in progress. Instance is in the EC2 Availability Zone for which LoadBalancer is not
   * configured to route traffic to. Instance is not currently registered with the LoadBalancer.
   * Instance deregistration currently in progress. Disa
   */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceStateSchema: Schema<InstanceState> = s.object<InstanceState>(
  {
    instanceId: s.optional(s.string()),
    state: s.optional(s.string()),
    reasonCode: s.optional(s.string()),
    description: s.optional(s.string()),
    _keysMap: {
      instanceId: "InstanceId",
      state: "State",
      reasonCode: "ReasonCode",
      description: "Description",
    },
  },
  { additionalProperties: s.json() },
);
