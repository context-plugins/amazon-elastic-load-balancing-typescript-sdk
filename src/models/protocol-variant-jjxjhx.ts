import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The protocol for connections from clients to the load balancer. Application Load Balancers
 * support the HTTP and HTTPS protocols. Network Load Balancers support the TCP, TLS, UDP, TCP_UDP,
 * QUIC, and TCP_QUIC protocols. You can’t change the protocol to UDP, TCP_UDP, QUIC, or TCP_QUIC if
 * dual-stack mode is enabled. You can't specify a protocol for a Gateway Load Balancer.
 */
export const ProtocolVariantJjxjhx = {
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
export type ProtocolVariantJjxjhx =
  | (typeof ProtocolVariantJjxjhx)[keyof typeof ProtocolVariantJjxjhx]
  | (string & {});

export const protocolVariantJjxjhxSchema: EnumSchema<ProtocolVariantJjxjhx> =
  s.enumOf<ProtocolVariantJjxjhx>(ProtocolVariantJjxjhx);
