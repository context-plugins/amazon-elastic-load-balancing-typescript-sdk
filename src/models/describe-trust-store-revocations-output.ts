import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  describeTrustStoreRevocationSchema,
  type DescribeTrustStoreRevocation,
} from "./describe-trust-store-revocation.js";

export type DescribeTrustStoreRevocationsOutput = {
  /** Information about the revocation file in the trust store. */
  trustStoreRevocations?: DescribeTrustStoreRevocation[];
  /**
   * If there are additional results, this is the marker for the next set of results. Otherwise,
   * this is null.
   */
  nextMarker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTrustStoreRevocationsOutputSchema: Schema<DescribeTrustStoreRevocationsOutput> =
  s.object<DescribeTrustStoreRevocationsOutput>(
    {
      trustStoreRevocations: s.optional(s.array(s.lazy(() => describeTrustStoreRevocationSchema))),
      nextMarker: s.optional(s.string()),
      _keysMap: {
        trustStoreRevocations: "TrustStoreRevocations",
        nextMarker: "NextMarker",
      },
    },
    { additionalProperties: s.json() },
  );
