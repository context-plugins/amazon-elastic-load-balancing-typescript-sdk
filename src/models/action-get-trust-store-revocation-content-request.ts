import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionGetTrustStoreRevocationContentRequest = {
  /** @default "GetTrustStoreRevocationContent" */
  action?: "GetTrustStoreRevocationContent";
  /** @default "2015-12-01" */
  version?: "2015-12-01";
  /** The Amazon Resource Name (ARN) of the trust store. */
  trustStoreArn: string;
  /** The revocation ID of the revocation file. */
  revocationId: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetTrustStoreRevocationContentRequestSchema: Schema<ActionGetTrustStoreRevocationContentRequest> =
  s.object<ActionGetTrustStoreRevocationContentRequest>(
    {
      action: s.defaulted(s.literal("GetTrustStoreRevocationContent"), "GetTrustStoreRevocationContent"),
      version: s.defaulted(s.literal("2015-12-01"), "2015-12-01"),
      trustStoreArn: s.string(),
      revocationId: s.int(),
      _keysMap: {
        action: "Action",
        version: "Version",
        trustStoreArn: "TrustStoreArn",
        revocationId: "RevocationId",
      },
    },
    { additionalProperties: s.json() },
  );
