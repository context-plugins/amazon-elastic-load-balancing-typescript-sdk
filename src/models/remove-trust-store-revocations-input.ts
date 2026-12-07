import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RemoveTrustStoreRevocationsInput = {
  /** The Amazon Resource Name (ARN) of the trust store. */
  trustStoreArn: string;
  /** The revocation IDs of the revocation files you want to remove. */
  revocationIds: number[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const removeTrustStoreRevocationsInputSchema: Schema<RemoveTrustStoreRevocationsInput> =
  s.object<RemoveTrustStoreRevocationsInput>(
    {
      trustStoreArn: s.string(),
      revocationIds: s.array(s.int()),
      _keysMap: {
        trustStoreArn: "TrustStoreArn",
        revocationIds: "RevocationIds",
      },
    },
    { additionalProperties: s.json() },
  );
