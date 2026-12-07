import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The protocol to use to connect with the target. The GENEVE, TLS, UDP, and TCP_UDP protocols are
 * not supported for health checks.
 */
export const HealthCheckProtocolTargetGroup = {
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
export type HealthCheckProtocolTargetGroup =
  | (typeof HealthCheckProtocolTargetGroup)[keyof typeof HealthCheckProtocolTargetGroup]
  | (string & {});

export const healthCheckProtocolTargetGroupSchema: EnumSchema<HealthCheckProtocolTargetGroup> =
  s.enumOf<HealthCheckProtocolTargetGroup>(HealthCheckProtocolTargetGroup);
