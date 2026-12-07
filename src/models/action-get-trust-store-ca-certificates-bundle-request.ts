import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionGetTrustStoreCaCertificatesBundleRequest = {
  /** @default "GetTrustStoreCaCertificatesBundle" */
  action?: "GetTrustStoreCaCertificatesBundle";
  /** @default "2015-12-01" */
  version?: "2015-12-01";
  /** The Amazon Resource Name (ARN) of the trust store. */
  trustStoreArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetTrustStoreCaCertificatesBundleRequestSchema: Schema<ActionGetTrustStoreCaCertificatesBundleRequest> =
  s.object<ActionGetTrustStoreCaCertificatesBundleRequest>(
    {
      action: s.defaulted(
        s.literal("GetTrustStoreCaCertificatesBundle"),
        "GetTrustStoreCaCertificatesBundle",
      ),
      version: s.defaulted(s.literal("2015-12-01"), "2015-12-01"),
      trustStoreArn: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        trustStoreArn: "TrustStoreArn",
      },
    },
    { additionalProperties: s.json() },
  );
