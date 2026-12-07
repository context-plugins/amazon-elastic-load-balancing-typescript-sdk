import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { trustStoreAssociationSchema, type TrustStoreAssociation } from "./trust-store-association.js";

export type DescribeTrustStoreAssociationsOutput = {
  /** Information about the resources the trust store is associated to. */
  trustStoreAssociations?: TrustStoreAssociation[];
  /**
   * If there are additional results, this is the marker for the next set of results. Otherwise,
   * this is null.
   */
  nextMarker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTrustStoreAssociationsOutputSchema: Schema<DescribeTrustStoreAssociationsOutput> =
  s.object<DescribeTrustStoreAssociationsOutput>(
    {
      trustStoreAssociations: s.optional(s.array(s.lazy(() => trustStoreAssociationSchema))),
      nextMarker: s.optional(s.string()),
      _keysMap: {
        trustStoreAssociations: "TrustStoreAssociations",
        nextMarker: "NextMarker",
      },
    },
    { additionalProperties: s.json() },
  );
