import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetTrustStoreCaCertificatesBundleInput = {
  /** The Amazon Resource Name (ARN) of the trust store. */
  trustStoreArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTrustStoreCaCertificatesBundleInputSchema: Schema<GetTrustStoreCaCertificatesBundleInput> =
  s.object<GetTrustStoreCaCertificatesBundleInput>(
    {
      trustStoreArn: s.string(),
      _keysMap: {
        trustStoreArn: "TrustStoreArn",
      },
    },
    { additionalProperties: s.json() },
  );
