import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteTrustStoreInput = {
  /** The Amazon Resource Name (ARN) of the trust store. */
  trustStoreArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteTrustStoreInputSchema: Schema<DeleteTrustStoreInput> = s.object<DeleteTrustStoreInput>(
  {
    trustStoreArn: s.string(),
    _keysMap: {
      trustStoreArn: "TrustStoreArn",
    },
  },
  { additionalProperties: s.json() },
);
