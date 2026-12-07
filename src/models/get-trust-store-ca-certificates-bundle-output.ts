import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetTrustStoreCaCertificatesBundleOutput = {
  /** The ca certificate bundles Amazon S3 URI. */
  location?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTrustStoreCaCertificatesBundleOutputSchema: Schema<GetTrustStoreCaCertificatesBundleOutput> =
  s.object<GetTrustStoreCaCertificatesBundleOutput>(
    {
      location: s.optional(s.string()),
      _keysMap: {
        location: "Location",
      },
    },
    { additionalProperties: s.json() },
  );
