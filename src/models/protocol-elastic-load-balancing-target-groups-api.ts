import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The protocol to use for routing traffic to the targets. For Application Load Balancers, the
 * supported protocols are HTTP and HTTPS. For Network Load Balancers, the supported protocols are
 * TCP, TLS, UDP, TCP_UDP, QUIC, or TCP_QUIC. For Gateway Load Balancers, the supported protocol is
 * GENEVE. A TCP_UDP listener must be associated with a TCP_UDP target group. A TCP_QUIC listener
 * must be associated with a TCP_QUIC target group. If the target is a Lambda function, this
 * parameter does not apply.
 */
export const ProtocolElasticLoadBalancingTargetGroupsApi = {
  Http: "HTTP",
  Https: "HTTPS",
  Tcp: "TCP",
  Tls: "TLS",
  Udp: "UDP",
  TcpUdp: "TCP_UDP",
  Geneve: "GENEVE",
  Quic: "QUIC",
  TcpQuic: "TCP_QUIC",
} as const;
export type ProtocolElasticLoadBalancingTargetGroupsApi =
  | (typeof ProtocolElasticLoadBalancingTargetGroupsApi)[keyof typeof ProtocolElasticLoadBalancingTargetGroupsApi]
  | (string & {});

export const protocolElasticLoadBalancingTargetGroupsApiSchema: EnumSchema<ProtocolElasticLoadBalancingTargetGroupsApi> =
  s.enumOf<ProtocolElasticLoadBalancingTargetGroupsApi>(ProtocolElasticLoadBalancingTargetGroupsApi);
