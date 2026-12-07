import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status code. */
export const CodeElasticLoadBalancingOperationsApi = {
  Provisioned: "provisioned",
  Pending: "pending",
  Rebalancing: "rebalancing",
  Failed: "failed",
} as const;
export type CodeElasticLoadBalancingOperationsApi =
  | (typeof CodeElasticLoadBalancingOperationsApi)[keyof typeof CodeElasticLoadBalancingOperationsApi]
  | (string & {});

export const codeElasticLoadBalancingOperationsApiSchema: EnumSchema<CodeElasticLoadBalancingOperationsApi> =
  s.enumOf<CodeElasticLoadBalancingOperationsApi>(CodeElasticLoadBalancingOperationsApi);
