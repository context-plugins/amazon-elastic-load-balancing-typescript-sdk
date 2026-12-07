import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { availabilityZoneSchema, type AvailabilityZone } from "./availability-zone.js";
import {
  enablePrefixForIpv6SourceNatSetSubnetsOutputSchema,
  type EnablePrefixForIpv6SourceNatSetSubnetsOutput,
} from "./enable-prefix-for-ipv6-source-nat-set-subnets-output.js";
import {
  ipAddressTypeDualstackwithoutpublicipv4Schema,
  type IpAddressTypeDualstackwithoutpublicipv4,
} from "./ip-address-type-dualstackwithoutpublicipv4.js";

export type SetSubnetsOutput = {
  /** Information about the subnets. */
  availabilityZones?: AvailabilityZone[];
  /** The IP address type. */
  ipAddressType?: IpAddressTypeDualstackwithoutpublicipv4;
  /**
   * [Network Load Balancers] Indicates whether to use an IPv6 prefix from each subnet for source
   * NAT.
   */
  enablePrefixForIpv6SourceNat?: EnablePrefixForIpv6SourceNatSetSubnetsOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const setSubnetsOutputSchema: Schema<SetSubnetsOutput> = s.object<SetSubnetsOutput>(
  {
    availabilityZones: s.optional(s.array(s.lazy(() => availabilityZoneSchema))),
    ipAddressType: s.optional(s.lazy(() => ipAddressTypeDualstackwithoutpublicipv4Schema)),
    enablePrefixForIpv6SourceNat: s.optional(
      s.lazy(() => enablePrefixForIpv6SourceNatSetSubnetsOutputSchema),
    ),
    _keysMap: {
      availabilityZones: "AvailabilityZones",
      ipAddressType: "IpAddressType",
      enablePrefixForIpv6SourceNat: "EnablePrefixForIpv6SourceNat",
    },
  },
  { additionalProperties: s.json() },
);
