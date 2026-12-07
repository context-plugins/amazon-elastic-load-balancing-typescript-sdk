import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The IP address type. */
export const IpAddressTypeDualstackwithoutpublicipv4 = {
  Ipv4: "ipv4",
  Dualstack: "dualstack",
  DualstackWithoutPublicIpv4: "dualstack-without-public-ipv4",
} as const;
export type IpAddressTypeDualstackwithoutpublicipv4 =
  | (typeof IpAddressTypeDualstackwithoutpublicipv4)[keyof typeof IpAddressTypeDualstackwithoutpublicipv4]
  | (string & {});

export const ipAddressTypeDualstackwithoutpublicipv4Schema: EnumSchema<IpAddressTypeDualstackwithoutpublicipv4> =
  s.enumOf<IpAddressTypeDualstackwithoutpublicipv4>(IpAddressTypeDualstackwithoutpublicipv4);
