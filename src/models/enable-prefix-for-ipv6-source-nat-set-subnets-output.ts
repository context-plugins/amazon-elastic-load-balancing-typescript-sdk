import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * [Network Load Balancers] Indicates whether to use an IPv6 prefix from each subnet for source NAT.
 */
export const EnablePrefixForIpv6SourceNatSetSubnetsOutput = {
  On: "on",
  Off: "off",
} as const;
export type EnablePrefixForIpv6SourceNatSetSubnetsOutput =
  | (typeof EnablePrefixForIpv6SourceNatSetSubnetsOutput)[keyof typeof EnablePrefixForIpv6SourceNatSetSubnetsOutput]
  | (string & {});

export const enablePrefixForIpv6SourceNatSetSubnetsOutputSchema: EnumSchema<EnablePrefixForIpv6SourceNatSetSubnetsOutput> =
  s.enumOf<EnablePrefixForIpv6SourceNatSetSubnetsOutput>(EnablePrefixForIpv6SourceNatSetSubnetsOutput);
