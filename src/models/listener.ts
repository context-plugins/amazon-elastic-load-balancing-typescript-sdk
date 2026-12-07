import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionSchema, type Action } from "./action.js";
import { certificateSchema, type Certificate } from "./certificate.js";
import {
  mutualAuthenticationAttributesSchema,
  type MutualAuthenticationAttributes,
} from "./mutual-authentication-attributes.js";
import { protocolListenerSchema, type ProtocolListener } from "./protocol-listener.js";

export type Listener = {
  /** The Amazon Resource Name (ARN) of the listener. */
  listenerArn?: string;
  /** The Amazon Resource Name (ARN) of the load balancer. */
  loadBalancerArn?: string;
  /** The port on which the load balancer is listening. */
  port?: number;
  /** The protocol for connections from clients to the load balancer. */
  protocol?: ProtocolListener;
  /** [HTTPS or TLS listener] The default certificate for the listener. */
  certificates?: Certificate[];
  /**
   * [HTTPS or TLS listener] The security policy that defines which protocols and ciphers are
   * supported.
   */
  sslPolicy?: string;
  /** The default actions for the listener. */
  defaultActions?: Action[];
  /** [TLS listener] The name of the Application-Layer Protocol Negotiation (ALPN) policy. */
  alpnPolicy?: string[];
  mutualAuthentication?: MutualAuthenticationAttributes;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listenerSchema: Schema<Listener> = s.object<Listener>(
  {
    listenerArn: s.optional(s.string()),
    loadBalancerArn: s.optional(s.string()),
    port: s.optional(s.int()),
    protocol: s.optional(s.lazy(() => protocolListenerSchema)),
    certificates: s.optional(s.array(s.lazy(() => certificateSchema))),
    sslPolicy: s.optional(s.string()),
    defaultActions: s.optional(s.array(s.lazy(() => actionSchema))),
    alpnPolicy: s.optional(s.array(s.string())),
    mutualAuthentication: s.optional(s.lazy(() => mutualAuthenticationAttributesSchema)),
    _keysMap: {
      listenerArn: "ListenerArn",
      loadBalancerArn: "LoadBalancerArn",
      port: "Port",
      protocol: "Protocol",
      certificates: "Certificates",
      sslPolicy: "SslPolicy",
      defaultActions: "DefaultActions",
      alpnPolicy: "AlpnPolicy",
      mutualAuthentication: "MutualAuthentication",
    },
  },
  { additionalProperties: s.json() },
);
