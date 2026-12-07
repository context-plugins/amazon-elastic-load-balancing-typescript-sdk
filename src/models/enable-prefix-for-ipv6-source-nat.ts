import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * [Network Load Balancers with UDP listeners] Indicates whether to use an IPv6 prefix from each
 * subnet for source NAT. The IP address type must be dualstack. The default value is off.
 */
export const EnablePrefixForIpv6SourceNat = {
  On: "on",
  Off: "off",
} as const;
export type EnablePrefixForIpv6SourceNat =
  | (typeof EnablePrefixForIpv6SourceNat)[keyof typeof EnablePrefixForIpv6SourceNat]
  | (string & {});

export const enablePrefixForIpv6SourceNatSchema: EnumSchema<EnablePrefixForIpv6SourceNat> =
  s.enumOf<EnablePrefixForIpv6SourceNat>(EnablePrefixForIpv6SourceNat);
