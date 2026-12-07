import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { trustStoreSchema, type TrustStore } from "./trust-store.js";

export type ModifyTrustStoreOutput = {
  /** Information about the modified trust store. */
  trustStores?: TrustStore[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyTrustStoreOutputSchema: Schema<ModifyTrustStoreOutput> = s.object<ModifyTrustStoreOutput>(
  {
    trustStores: s.optional(s.array(s.lazy(() => trustStoreSchema))),
    _keysMap: {
      trustStores: "TrustStores",
    },
  },
  { additionalProperties: s.json() },
);
