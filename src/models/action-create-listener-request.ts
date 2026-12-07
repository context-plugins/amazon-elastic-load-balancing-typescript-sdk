import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionSchema, type Action } from "./action.js";
import { certificateSchema, type Certificate } from "./certificate.js";
import {
  mutualAuthenticationAttributesSchema,
  type MutualAuthenticationAttributes,
} from "./mutual-authentication-attributes.js";
import { protocolSchema, type Protocol } from "./protocol.js";
import { tagSchema, type Tag } from "./tag.js";

export type ActionCreateListenerRequest = {
  /** @default "CreateListener" */
  action?: "CreateListener";
  /** @default "2015-12-01" */
  version?: "2015-12-01";
  /** The Amazon Resource Name (ARN) of the load balancer. */
  loadBalancerArn: string;
  /**
   * The protocol for connections from clients to the load balancer. For Application Load Balancers,
   * the supported protocols are HTTP and HTTPS. For Network Load Balancers, the supported protocols
   * are TCP, TLS, UDP, TCP_UDP, QUIC, and TCP_QUIC. You can’t specify the UDP, TCP_UDP, QUIC, or
   * TCP_QUIC protocol if dual-stack mode is enabled. You can't specify a protocol for a Gateway
   * Load Balancer.
   */
  protocol?: Protocol;
  /**
   * The port on which the load balancer is listening. You can't specify a port for a Gateway Load
   * Balancer.
   */
  port?: number;
  /**
   * [HTTPS and TLS listeners] The security policy that defines which protocols and ciphers are
   * supported. For more information, see Security policies in the Application Load Balancers Guide
   * and Security policies in the Network Load Balancers Guide.
   */
  sslPolicy?: string;
  /**
   * [HTTPS and TLS listeners] The default certificate for the listener. You must provide exactly
   * one certificate. Set CertificateArn to the certificate ARN but do not set IsDefault.
   */
  certificates?: Certificate[];
  /** The actions for the default rule. */
  defaultActions: Action[];
  /**
   * [TLS listeners] The name of the Application-Layer Protocol Negotiation (ALPN) policy. You can
   * specify one policy name. The following are the possible values: HTTP1Only HTTP2Only
   * HTTP2Optional HTTP2Preferred None For more information, see ALPN policies in the Network Load
   * Balancers Guide.
   */
  alpnPolicy?: string[];
  /** The tags to assign to the listener. */
  tags?: Tag[];
  mutualAuthentication?: MutualAuthenticationAttributes;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateListenerRequestSchema: Schema<ActionCreateListenerRequest> =
  s.object<ActionCreateListenerRequest>(
    {
      action: s.defaulted(s.literal("CreateListener"), "CreateListener"),
      version: s.defaulted(s.literal("2015-12-01"), "2015-12-01"),
      loadBalancerArn: s.string(),
      protocol: s.optional(s.lazy(() => protocolSchema)),
      port: s.optional(s.int()),
      sslPolicy: s.optional(s.string()),
      certificates: s.optional(s.array(s.lazy(() => certificateSchema))),
      defaultActions: s.array(s.lazy(() => actionSchema)),
      alpnPolicy: s.optional(s.array(s.string())),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      mutualAuthentication: s.optional(s.lazy(() => mutualAuthenticationAttributesSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        loadBalancerArn: "LoadBalancerArn",
        protocol: "Protocol",
        port: "Port",
        sslPolicy: "SslPolicy",
        certificates: "Certificates",
        defaultActions: "DefaultActions",
        alpnPolicy: "AlpnPolicy",
        tags: "Tags",
        mutualAuthentication: "MutualAuthentication",
      },
    },
    { additionalProperties: s.json() },
  );
