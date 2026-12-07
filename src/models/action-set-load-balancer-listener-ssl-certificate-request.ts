import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionSetLoadBalancerListenerSslCertificateRequest = {
  /** @default "SetLoadBalancerListenerSSLCertificate" */
  action?: "SetLoadBalancerListenerSSLCertificate";
  /** @default "2012-06-01" */
  version?: "2012-06-01";
  /** The name of the load balancer. */
  loadBalancerName: string;
  /** The port that uses the specified SSL certificate. */
  loadBalancerPort: number;
  /** The Amazon Resource Name (ARN) of the SSL certificate. */
  sslCertificateId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionSetLoadBalancerListenerSslCertificateRequestSchema: Schema<ActionSetLoadBalancerListenerSslCertificateRequest> =
  s.object<ActionSetLoadBalancerListenerSslCertificateRequest>(
    {
      action: s.defaulted(
        s.literal("SetLoadBalancerListenerSSLCertificate"),
        "SetLoadBalancerListenerSSLCertificate",
      ),
      version: s.defaulted(s.literal("2012-06-01"), "2012-06-01"),
      loadBalancerName: s.string(),
      loadBalancerPort: s.int(),
      sslCertificateId: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        loadBalancerName: "LoadBalancerName",
        loadBalancerPort: "LoadBalancerPort",
        sslCertificateId: "SSLCertificateId",
      },
    },
    { additionalProperties: s.json() },
  );
