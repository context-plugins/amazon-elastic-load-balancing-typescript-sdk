import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteTrustStoreRequest = {
  /** @default "DeleteTrustStore" */
  action?: "DeleteTrustStore";
  /** @default "2015-12-01" */
  version?: "2015-12-01";
  /** The Amazon Resource Name (ARN) of the trust store. */
  trustStoreArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteTrustStoreRequestSchema: Schema<ActionDeleteTrustStoreRequest> =
  s.object<ActionDeleteTrustStoreRequest>(
    {
      action: s.defaulted(s.literal("DeleteTrustStore"), "DeleteTrustStore"),
      version: s.defaulted(s.literal("2015-12-01"), "2015-12-01"),
      trustStoreArn: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        trustStoreArn: "TrustStoreArn",
      },
    },
    { additionalProperties: s.json() },
  );
