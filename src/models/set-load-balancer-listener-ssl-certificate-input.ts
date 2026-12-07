import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SetLoadBalancerListenerSslCertificateInput = {
  /** The name of the load balancer. */
  loadBalancerName: string;
  /** The port that uses the specified SSL certificate. */
  loadBalancerPort: number;
  /** The Amazon Resource Name (ARN) of the SSL certificate. */
  sslCertificateId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const setLoadBalancerListenerSslCertificateInputSchema: Schema<SetLoadBalancerListenerSslCertificateInput> =
  s.object<SetLoadBalancerListenerSslCertificateInput>(
    {
      loadBalancerName: s.string(),
      loadBalancerPort: s.int(),
      sslCertificateId: s.string(),
      _keysMap: {
        loadBalancerName: "LoadBalancerName",
        loadBalancerPort: "LoadBalancerPort",
        sslCertificateId: "SSLCertificateId",
      },
    },
    { additionalProperties: s.json() },
  );
