import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The protocol to use for routing traffic to the targets. */
export const ProtocolTargetGroup = {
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
export type ProtocolTargetGroup =
  | (typeof ProtocolTargetGroup)[keyof typeof ProtocolTargetGroup]
  | (string & {});

export const protocolTargetGroupSchema: EnumSchema<ProtocolTargetGroup> =
  s.enumOf<ProtocolTargetGroup>(ProtocolTargetGroup);
