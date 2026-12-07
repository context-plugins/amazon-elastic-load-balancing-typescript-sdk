import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IpamPools = {
  /** The ID of the IPv4 IPAM pool. */
  ipv4IpamPoolId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipamPoolsSchema: Schema<IpamPools> = s.object<IpamPools>(
  {
    ipv4IpamPoolId: s.optional(s.string()),
    _keysMap: {
      ipv4IpamPoolId: "Ipv4IpamPoolId",
    },
  },
  { additionalProperties: s.json() },
);
