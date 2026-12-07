import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The protocol the load balancer uses when performing health checks on targets. For Application
 * Load Balancers, the default is HTTP. For Network Load Balancers and Gateway Load Balancers, the
 * default is TCP. The TCP protocol is not supported for health checks if the protocol of the target
 * group is HTTP or HTTPS. The GENEVE, TLS, UDP, TCP_UDP, QUIC, and TCP_QUIC protocols are not
 * supported for health checks.
 */
export const HealthCheckProtocol = {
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
export type HealthCheckProtocol =
  | (typeof HealthCheckProtocol)[keyof typeof HealthCheckProtocol]
  | (string & {});

export const healthCheckProtocolSchema: EnumSchema<HealthCheckProtocol> =
  s.enumOf<HealthCheckProtocol>(HealthCheckProtocol);
