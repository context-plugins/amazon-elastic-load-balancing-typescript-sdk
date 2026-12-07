import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  advertiseTrustStoreCaNamesSchema,
  type AdvertiseTrustStoreCaNames,
} from "./advertise-trust-store-ca-names.js";
import {
  trustStoreAssociationStatusSchema,
  type TrustStoreAssociationStatus,
} from "./trust-store-association-status.js";

export type MutualAuthenticationAttributes = {
  /**
   * The client certificate handling method. Options are off, passthrough or verify. The default
   * value is off.
   */
  mode?: string;
  /** The Amazon Resource Name (ARN) of the trust store. */
  trustStoreArn?: string;
  /** Indicates whether expired client certificates are ignored. */
  ignoreClientCertificateExpiry?: boolean;
  /** Indicates a shared trust stores association status. */
  trustStoreAssociationStatus?: TrustStoreAssociationStatus;
  /** Indicates whether trust store CA certificate names are advertised. */
  advertiseTrustStoreCaNames?: AdvertiseTrustStoreCaNames;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mutualAuthenticationAttributesSchema: Schema<MutualAuthenticationAttributes> =
  s.object<MutualAuthenticationAttributes>(
    {
      mode: s.optional(s.string()),
      trustStoreArn: s.optional(s.string()),
      ignoreClientCertificateExpiry: s.optional(s.boolean()),
      trustStoreAssociationStatus: s.optional(s.lazy(() => trustStoreAssociationStatusSchema)),
      advertiseTrustStoreCaNames: s.optional(s.lazy(() => advertiseTrustStoreCaNamesSchema)),
      _keysMap: {
        mode: "Mode",
        trustStoreArn: "TrustStoreArn",
        ignoreClientCertificateExpiry: "IgnoreClientCertificateExpiry",
        trustStoreAssociationStatus: "TrustStoreAssociationStatus",
        advertiseTrustStoreCaNames: "AdvertiseTrustStoreCaNames",
      },
    },
    { additionalProperties: s.json() },
  );
