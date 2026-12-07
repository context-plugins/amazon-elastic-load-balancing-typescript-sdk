import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipamPoolsSchema, type IpamPools } from "./ipam-pools.js";

export type ModifyIpPoolsOutput = {
  ipamPools?: IpamPools;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyIpPoolsOutputSchema: Schema<ModifyIpPoolsOutput> = s.object<ModifyIpPoolsOutput>(
  {
    ipamPools: s.optional(s.lazy(() => ipamPoolsSchema)),
    _keysMap: {
      ipamPools: "IpamPools",
    },
  },
  { additionalProperties: s.json() },
);
