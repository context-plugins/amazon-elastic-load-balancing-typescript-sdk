import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cipherSchema, type Cipher } from "./cipher.js";

export type SslPolicy = {
  /** The protocols. */
  sslProtocols?: string[];
  /** The ciphers. */
  ciphers?: Cipher[];
  /** The name of the policy. */
  name?: string;
  /** The supported load balancers. */
  supportedLoadBalancerTypes?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sslPolicySchema: Schema<SslPolicy> = s.object<SslPolicy>(
  {
    sslProtocols: s.optional(s.array(s.string())),
    ciphers: s.optional(s.array(s.lazy(() => cipherSchema))),
    name: s.optional(s.string()),
    supportedLoadBalancerTypes: s.optional(s.array(s.string())),
    _keysMap: {
      sslProtocols: "SslProtocols",
      ciphers: "Ciphers",
      name: "Name",
      supportedLoadBalancerTypes: "SupportedLoadBalancerTypes",
    },
  },
  { additionalProperties: s.json() },
);
