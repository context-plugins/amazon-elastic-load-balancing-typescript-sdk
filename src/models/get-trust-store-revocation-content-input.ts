import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetTrustStoreRevocationContentInput = {
  /** The Amazon Resource Name (ARN) of the trust store. */
  trustStoreArn: string;
  /** The revocation ID of the revocation file. */
  revocationId: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTrustStoreRevocationContentInputSchema: Schema<GetTrustStoreRevocationContentInput> =
  s.object<GetTrustStoreRevocationContentInput>(
    {
      trustStoreArn: s.string(),
      revocationId: s.int(),
      _keysMap: {
        trustStoreArn: "TrustStoreArn",
        revocationId: "RevocationId",
      },
    },
    { additionalProperties: s.json() },
  );
