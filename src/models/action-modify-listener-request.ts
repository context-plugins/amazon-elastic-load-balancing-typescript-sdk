import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionSchema, type Action } from "./action.js";
import { certificateSchema, type Certificate } from "./certificate.js";
import {
  mutualAuthenticationAttributesSchema,
  type MutualAuthenticationAttributes,
} from "./mutual-authentication-attributes.js";
import { protocolVariantJjxjhxSchema, type ProtocolVariantJjxjhx } from "./protocol-variant-jjxjhx.js";

export type ActionModifyListenerRequest = {
  /** @default "ModifyListener" */
  action?: "ModifyListener";
  /** @default "2015-12-01" */
  version?: "2015-12-01";
  /** The Amazon Resource Name (ARN) of the listener. */
  listenerArn: string;
  /**
   * The port for connections from clients to the load balancer. You can't specify a port for a
   * Gateway Load Balancer.
   */
  port?: number;
  /**
   * The protocol for connections from clients to the load balancer. Application Load Balancers
   * support the HTTP and HTTPS protocols. Network Load Balancers support the TCP, TLS, UDP,
   * TCP_UDP, QUIC, and TCP_QUIC protocols. You can’t change the protocol to UDP, TCP_UDP, QUIC, or
   * TCP_QUIC if dual-stack mode is enabled. You can't specify a protocol for a Gateway Load
   * Balancer.
   */
  protocol?: ProtocolVariantJjxjhx;
  /**
   * [HTTPS and TLS listeners] The security policy that defines which protocols and ciphers are
   * supported. For more information, see Security policies in the Application Load Balancers Guide
   * or Security policies in the Network Load Balancers Guide.
   */
  sslPolicy?: string;
  /**
   * [HTTPS and TLS listeners] The default certificate for the listener. You must provide exactly
   * one certificate. Set CertificateArn to the certificate ARN but do not set IsDefault.
   */
  certificates?: Certificate[];
  /** The actions for the default rule. */
  defaultActions?: Action[];
  /**
   * [TLS listeners] The name of the Application-Layer Protocol Negotiation (ALPN) policy. You can
   * specify one policy name. The following are the possible values: HTTP1Only HTTP2Only
   * HTTP2Optional HTTP2Preferred None For more information, see ALPN policies in the Network Load
   * Balancers Guide.
   */
  alpnPolicy?: string[];
  mutualAuthentication?: MutualAuthenticationAttributes;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyListenerRequestSchema: Schema<ActionModifyListenerRequest> =
  s.object<ActionModifyListenerRequest>(
    {
      action: s.defaulted(s.literal("ModifyListener"), "ModifyListener"),
      version: s.defaulted(s.literal("2015-12-01"), "2015-12-01"),
      listenerArn: s.string(),
      port: s.optional(s.int()),
      protocol: s.optional(s.lazy(() => protocolVariantJjxjhxSchema)),
      sslPolicy: s.optional(s.string()),
      certificates: s.optional(s.array(s.lazy(() => certificateSchema))),
      defaultActions: s.optional(s.array(s.lazy(() => actionSchema))),
      alpnPolicy: s.optional(s.array(s.string())),
      mutualAuthentication: s.optional(s.lazy(() => mutualAuthenticationAttributesSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        listenerArn: "ListenerArn",
        port: "Port",
        protocol: "Protocol",
        sslPolicy: "SslPolicy",
        certificates: "Certificates",
        defaultActions: "DefaultActions",
        alpnPolicy: "AlpnPolicy",
        mutualAuthentication: "MutualAuthentication",
      },
    },
    { additionalProperties: s.json() },
  );
