import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDescribeTrustStoreRevocationsRequest = {
  /** @default "DescribeTrustStoreRevocations" */
  action?: "DescribeTrustStoreRevocations";
  /** @default "2015-12-01" */
  version?: "2015-12-01";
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

export const actionDescribeTrustStoreRevocationsRequestSchema: Schema<ActionDescribeTrustStoreRevocationsRequest> =
  s.object<ActionDescribeTrustStoreRevocationsRequest>(
    {
      action: s.defaulted(s.literal("DescribeTrustStoreRevocations"), "DescribeTrustStoreRevocations"),
      version: s.defaulted(s.literal("2015-12-01"), "2015-12-01"),
      trustStoreArn: s.string(),
      revocationIds: s.optional(s.array(s.int())),
      marker: s.optional(s.string()),
      pageSize: s.optional(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        trustStoreArn: "TrustStoreArn",
        revocationIds: "RevocationIds",
        marker: "Marker",
        pageSize: "PageSize",
      },
    },
    { additionalProperties: s.json() },
  );
