import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDescribeListenerCertificatesRequest = {
  /** @default "DescribeListenerCertificates" */
  action?: "DescribeListenerCertificates";
  /** @default "2015-12-01" */
  version?: "2015-12-01";
  /** The Amazon Resource Names (ARN) of the listener. */
  listenerArn: string;
  /** The marker for the next set of results. (You received this marker from a previous call.) */
  marker?: string;
  /** The maximum number of results to return with this call. */
  pageSize?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeListenerCertificatesRequestSchema: Schema<ActionDescribeListenerCertificatesRequest> =
  s.object<ActionDescribeListenerCertificatesRequest>(
    {
      action: s.defaulted(s.literal("DescribeListenerCertificates"), "DescribeListenerCertificates"),
      version: s.defaulted(s.literal("2015-12-01"), "2015-12-01"),
      listenerArn: s.string(),
      marker: s.optional(s.string()),
      pageSize: s.optional(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        listenerArn: "ListenerArn",
        marker: "Marker",
        pageSize: "PageSize",
      },
    },
    { additionalProperties: s.json() },
  );
