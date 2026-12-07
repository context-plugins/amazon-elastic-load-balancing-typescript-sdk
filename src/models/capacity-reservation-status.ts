import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codeElasticLoadBalancingOperationsApiSchema,
  type CodeElasticLoadBalancingOperationsApi,
} from "./code-elastic-load-balancing-operations-api.js";

export type CapacityReservationStatus = {
  /** The status code. */
  code?: CodeElasticLoadBalancingOperationsApi;
  /** The reason code for the status. */
  reason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacityReservationStatusSchema: Schema<CapacityReservationStatus> =
  s.object<CapacityReservationStatus>(
    {
      code: s.optional(s.lazy(() => codeElasticLoadBalancingOperationsApiSchema)),
      reason: s.optional(s.string()),
      _keysMap: {
        code: "Code",
        reason: "Reason",
      },
    },
    { additionalProperties: s.json() },
  );
