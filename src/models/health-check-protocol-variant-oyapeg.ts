import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The protocol the load balancer uses when performing health checks on targets. For Application
 * Load Balancers, the default is HTTP. For Network Load Balancers and Gateway Load Balancers, the
 * default is TCP. The TCP protocol is not supported for health checks if the protocol of the target
 * group is HTTP or HTTPS. It is supported for health checks only if the protocol of the target
 * group is TCP, TLS, UDP, or TCP_UDP. The GENEVE, TLS, UDP, TCP_UDP, QUIC, and TCP_QUIC protocols
 * are not supported for health checks.
 */
export const HealthCheckProtocolVariantOyapeg = {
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
export type HealthCheckProtocolVariantOyapeg =
  | (typeof HealthCheckProtocolVariantOyapeg)[keyof typeof HealthCheckProtocolVariantOyapeg]
  | (string & {});

export const healthCheckProtocolVariantOyapegSchema: EnumSchema<HealthCheckProtocolVariantOyapeg> =
  s.enumOf<HealthCheckProtocolVariantOyapeg>(HealthCheckProtocolVariantOyapeg);
