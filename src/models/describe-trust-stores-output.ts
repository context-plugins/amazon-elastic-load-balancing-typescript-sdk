import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { trustStoreSchema, type TrustStore } from "./trust-store.js";

export type DescribeTrustStoresOutput = {
  /** Information about the trust stores. */
  trustStores?: TrustStore[];
  /**
   * If there are additional results, this is the marker for the next set of results. Otherwise,
   * this is null.
   */
  nextMarker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTrustStoresOutputSchema: Schema<DescribeTrustStoresOutput> =
  s.object<DescribeTrustStoresOutput>(
    {
      trustStores: s.optional(s.array(s.lazy(() => trustStoreSchema))),
      nextMarker: s.optional(s.string()),
      _keysMap: {
        trustStores: "TrustStores",
        nextMarker: "NextMarker",
      },
    },
    { additionalProperties: s.json() },
  );
