import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { trustStoreRevocationSchema, type TrustStoreRevocation } from "./trust-store-revocation.js";

export type AddTrustStoreRevocationsOutput = {
  /** Information about the revocation file added to the trust store. */
  trustStoreRevocations?: TrustStoreRevocation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addTrustStoreRevocationsOutputSchema: Schema<AddTrustStoreRevocationsOutput> =
  s.object<AddTrustStoreRevocationsOutput>(
    {
      trustStoreRevocations: s.optional(s.array(s.lazy(() => trustStoreRevocationSchema))),
      _keysMap: {
        trustStoreRevocations: "TrustStoreRevocations",
      },
    },
    { additionalProperties: s.json() },
  );
