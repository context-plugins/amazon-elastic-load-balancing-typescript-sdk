import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ipAddressTypeDualstackwithoutpublicipv4Schema,
  type IpAddressTypeDualstackwithoutpublicipv4,
} from "./ip-address-type-dualstackwithoutpublicipv4.js";

export type SetIpAddressTypeOutput = {
  /** The IP address type. */
  ipAddressType?: IpAddressTypeDualstackwithoutpublicipv4;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const setIpAddressTypeOutputSchema: Schema<SetIpAddressTypeOutput> = s.object<SetIpAddressTypeOutput>(
  {
    ipAddressType: s.optional(s.lazy(() => ipAddressTypeDualstackwithoutpublicipv4Schema)),
    _keysMap: {
      ipAddressType: "IpAddressType",
    },
  },
  { additionalProperties: s.json() },
);
