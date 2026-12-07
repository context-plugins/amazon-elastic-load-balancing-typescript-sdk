import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeTrustStoresInput = {
  /** The Amazon Resource Name (ARN) of the trust store. */
  trustStoreArns?: string[];
  /** The names of the trust stores. */
  names?: string[];
  /** The marker for the next set of results. (You received this marker from a previous call.) */
  marker?: string;
  /** The maximum number of results to return with this call. */
  pageSize?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTrustStoresInputSchema: Schema<DescribeTrustStoresInput> =
  s.object<DescribeTrustStoresInput>(
    {
      trustStoreArns: s.optional(s.array(s.string())),
      names: s.optional(s.array(s.string())),
      marker: s.optional(s.string()),
      pageSize: s.optional(s.int()),
      _keysMap: {
        trustStoreArns: "TrustStoreArns",
        names: "Names",
        marker: "Marker",
        pageSize: "PageSize",
      },
    },
    { additionalProperties: s.json() },
  );
