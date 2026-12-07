import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ElasticloadbalancingListener = {
  /** The load balancer transport protocol to use for routing: HTTP, HTTPS, TCP, or SSL. */
  protocol: string;
  /**
   * The port on which the load balancer is listening. On EC2-VPC, you can specify any port from the
   * range 1-65535. On EC2-Classic, you can specify any port from the following list: 25, 80, 443,
   * 465, 587, 1024-65535.
   */
  loadBalancerPort: number;
  /**
   * The protocol to use for routing traffic to instances: HTTP, HTTPS, TCP, or SSL. If the
   * front-end protocol is TCP or SSL, the back-end protocol must be TCP or SSL. If the front-end
   * protocol is HTTP or HTTPS, the back-end protocol must be HTTP or HTTPS. If there is another
   * listener with the same InstancePort whose InstanceProtocol is secure, (HTTPS or SSL), the
   * listener's InstanceProtocol must also be secure. If there is another listener with the same
   * InstancePort whose InstanceProtocol is HTTP or TCP, the listener's InstanceProtocol must be
   * HTTP or TCP.
   */
  instanceProtocol?: string;
  /** The port on which the instance is listening. */
  instancePort: number;
  /** The Amazon Resource Name (ARN) of the server certificate. */
  sslCertificateId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const elasticloadbalancingListenerSchema: Schema<ElasticloadbalancingListener> =
  s.object<ElasticloadbalancingListener>(
    {
      protocol: s.string(),
      loadBalancerPort: s.int(),
      instanceProtocol: s.optional(s.string()),
      instancePort: s.int(),
      sslCertificateId: s.optional(s.string()),
      _keysMap: {
        protocol: "Protocol",
        loadBalancerPort: "LoadBalancerPort",
        instanceProtocol: "InstanceProtocol",
        instancePort: "InstancePort",
        sslCertificateId: "SSLCertificateId",
      },
    },
    { additionalProperties: s.json() },
  );
