import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ipAddressTypeElasticLoadBalancingOperationsApiSchema,
  type IpAddressTypeElasticLoadBalancingOperationsApi,
} from "./ip-address-type-elastic-load-balancing-operations-api.js";

export type SourceIpConditionConfig = {
  /**
   * The source IP addresses, in CIDR format. You can use both IPv4 and IPv6 addresses. Wildcards
   * are not supported. If you specify multiple addresses, the condition is satisfied if the source
   * IP address of the request matches one of the CIDR blocks. This condition is not satisfied by
   * the addresses in the X-Forwarded-For header. To search for addresses in the X-Forwarded-For
   * header, use an HTTP header condition. The total number of values must be less than, or equal to
   * five.
   */
  values?: string[];
  /**
   * The IP address type for Network Load Balancers. The valid values are: ipv4 – IPv4 addresses
   * only. ipv6 – IPv6 addresses only.
   */
  ipAddressType?: IpAddressTypeElasticLoadBalancingOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceIpConditionConfigSchema: Schema<SourceIpConditionConfig> =
  s.object<SourceIpConditionConfig>(
    {
      values: s.optional(s.array(s.string())),
      ipAddressType: s.optional(s.lazy(() => ipAddressTypeElasticLoadBalancingOperationsApiSchema)),
      _keysMap: {
        values: "Values",
        ipAddressType: "IpAddressType",
      },
    },
    { additionalProperties: s.json() },
  );
