import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { revocationContentSchema, type RevocationContent } from "./revocation-content.js";

export type AddTrustStoreRevocationsInput = {
  /** The Amazon Resource Name (ARN) of the trust store. */
  trustStoreArn: string;
  /** The revocation file to add. */
  revocationContents?: RevocationContent[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addTrustStoreRevocationsInputSchema: Schema<AddTrustStoreRevocationsInput> =
  s.object<AddTrustStoreRevocationsInput>(
    {
      trustStoreArn: s.string(),
      revocationContents: s.optional(s.array(s.lazy(() => revocationContentSchema))),
      _keysMap: {
        trustStoreArn: "TrustStoreArn",
        revocationContents: "RevocationContents",
      },
    },
    { additionalProperties: s.json() },
  );
