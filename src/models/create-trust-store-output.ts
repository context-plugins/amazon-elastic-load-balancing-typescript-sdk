import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { trustStoreSchema, type TrustStore } from "./trust-store.js";

export type CreateTrustStoreOutput = {
  /** Information about the trust store created. */
  trustStores?: TrustStore[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createTrustStoreOutputSchema: Schema<CreateTrustStoreOutput> = s.object<CreateTrustStoreOutput>(
  {
    trustStores: s.optional(s.array(s.lazy(() => trustStoreSchema))),
    _keysMap: {
      trustStores: "TrustStores",
    },
  },
  { additionalProperties: s.json() },
);
