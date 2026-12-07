import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDescribeTrustStoreAssociationsRequest = {
  /** @default "DescribeTrustStoreAssociations" */
  action?: "DescribeTrustStoreAssociations";
  /** @default "2015-12-01" */
  version?: "2015-12-01";
  /** The Amazon Resource Name (ARN) of the trust store. */
  trustStoreArn: string;
  /** The marker for the next set of results. (You received this marker from a previous call.) */
  marker?: string;
  /** The maximum number of results to return with this call. */
  pageSize?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeTrustStoreAssociationsRequestSchema: Schema<ActionDescribeTrustStoreAssociationsRequest> =
  s.object<ActionDescribeTrustStoreAssociationsRequest>(
    {
      action: s.defaulted(s.literal("DescribeTrustStoreAssociations"), "DescribeTrustStoreAssociations"),
      version: s.defaulted(s.literal("2015-12-01"), "2015-12-01"),
      trustStoreArn: s.string(),
      marker: s.optional(s.string()),
      pageSize: s.optional(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        trustStoreArn: "TrustStoreArn",
        marker: "Marker",
        pageSize: "PageSize",
      },
    },
    { additionalProperties: s.json() },
  );
