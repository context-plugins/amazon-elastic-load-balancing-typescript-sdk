import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The protocol for connections from clients to the load balancer. For Application Load Balancers,
 * the supported protocols are HTTP and HTTPS. For Network Load Balancers, the supported protocols
 * are TCP, TLS, UDP, TCP_UDP, QUIC, and TCP_QUIC. You can’t specify the UDP, TCP_UDP, QUIC, or
 * TCP_QUIC protocol if dual-stack mode is enabled. You can't specify a protocol for a Gateway Load
 * Balancer.
 */
export const Protocol = {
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
export type Protocol = (typeof Protocol)[keyof typeof Protocol] | (string & {});

export const protocolSchema: EnumSchema<Protocol> = s.enumOf<Protocol>(Protocol);
