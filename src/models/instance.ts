import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Instance = {
  /** The instance ID. */
  instanceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceSchema: Schema<Instance> = s.object<Instance>(
  {
    instanceId: s.optional(s.string()),
    _keysMap: {
      instanceId: "InstanceId",
    },
  },
  { additionalProperties: s.json() },
);
