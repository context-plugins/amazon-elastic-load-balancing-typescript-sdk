import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeTrustStoreRevocationsInput = {
  /** The Amazon Resource Name (ARN) of the trust store. */
  trustStoreArn: string;
  /** The revocation IDs of the revocation files you want to describe. */
  revocationIds?: number[];
  /** The marker for the next set of results. (You received this marker from a previous call.) */
  marker?: string;
  /** The maximum number of results to return with this call. */
  pageSize?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTrustStoreRevocationsInputSchema: Schema<DescribeTrustStoreRevocationsInput> =
  s.object<DescribeTrustStoreRevocationsInput>(
    {
      trustStoreArn: s.string(),
      revocationIds: s.optional(s.array(s.int())),
      marker: s.optional(s.string()),
      pageSize: s.optional(s.int()),
      _keysMap: {
        trustStoreArn: "TrustStoreArn",
        revocationIds: "RevocationIds",
        marker: "Marker",
        pageSize: "PageSize",
      },
    },
    { additionalProperties: s.json() },
  );
