import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The protocol for connections from clients to the load balancer. */
export const ProtocolListener = {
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
export type ProtocolListener = (typeof ProtocolListener)[keyof typeof ProtocolListener] | (string & {});

export const protocolListenerSchema: EnumSchema<ProtocolListener> =
  s.enumOf<ProtocolListener>(ProtocolListener);
