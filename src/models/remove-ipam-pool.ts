import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RemoveIpamPool = {
  Ipv4: "ipv4",
} as const;
export type RemoveIpamPool = (typeof RemoveIpamPool)[keyof typeof RemoveIpamPool] | (string & {});

export const removeIpamPoolSchema: EnumSchema<RemoveIpamPool> = s.enumOf<RemoveIpamPool>(RemoveIpamPool);
