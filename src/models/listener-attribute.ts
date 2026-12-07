import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListenerAttribute = {
  /**
   * The name of the attribute. The following attribute is supported by Network Load Balancers, and
   * Gateway Load Balancers. tcp.idle_timeout.seconds - The tcp idle timeout value, in seconds. The
   * valid range is 60-6000 seconds. The default is 350 seconds. The following attribute is only
   * supported by Gateway Load Balancers: send_tcp_reset.on_idle_timeout.enabled – Specifies whether
   * the Gateway Load Balancer sends a TCP Reset to the sender of traffic when a TCP flow's idle
   * timeout expires. This attribute also applies to non-SYN TCP packets received for flows that are
   * not in the flow table. The value i
   */
  key?: string;
  /** The value of the attribute. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listenerAttributeSchema: Schema<ListenerAttribute> = s.object<ListenerAttribute>(
  {
    key: s.optional(s.string()),
    value: s.optional(s.string()),
    _keysMap: {
      key: "Key",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
