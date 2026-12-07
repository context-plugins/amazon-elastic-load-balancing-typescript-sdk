import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipAddressTypeDualstackSchema, type IpAddressTypeDualstack } from "./ip-address-type-dualstack.js";

export type ActionSetIpAddressTypeRequest = {
  /** @default "SetIpAddressType" */
  action?: "SetIpAddressType";
  /** @default "2015-12-01" */
  version?: "2015-12-01";
  /** The Amazon Resource Name (ARN) of the load balancer. */
  loadBalancerArn: string;
  /**
   * The IP address type. Internal load balancers must use ipv4. [Application Load Balancers] The
   * possible values are ipv4 (IPv4 addresses), dualstack (IPv4 and IPv6 addresses), and
   * dualstack-without-public-ipv4 (public IPv6 addresses and private IPv4 and IPv6 addresses).
   * Application Load Balancer authentication supports IPv4 addresses only when connecting to an
   * Identity Provider (IdP) or Amazon Cognito endpoint. Without a public IPv4 address the load
   * balancer can't complete the authentication process, resulting in HTTP 500 errors. [Network Load
   * Balancers and Gateway Load Balancers] The possible va
   */
  ipAddressType: IpAddressTypeDualstack;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionSetIpAddressTypeRequestSchema: Schema<ActionSetIpAddressTypeRequest> =
  s.object<ActionSetIpAddressTypeRequest>(
    {
      action: s.defaulted(s.literal("SetIpAddressType"), "SetIpAddressType"),
      version: s.defaulted(s.literal("2015-12-01"), "2015-12-01"),
      loadBalancerArn: s.string(),
      ipAddressType: ipAddressTypeDualstackSchema,
      _keysMap: {
        action: "Action",
        version: "Version",
        loadBalancerArn: "LoadBalancerArn",
        ipAddressType: "IpAddressType",
      },
    },
    { additionalProperties: s.json() },
  );
