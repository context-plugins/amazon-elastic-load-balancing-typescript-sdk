import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionRemoveTrustStoreRevocationsRequest = {
  /** @default "RemoveTrustStoreRevocations" */
  action?: "RemoveTrustStoreRevocations";
  /** @default "2015-12-01" */
  version?: "2015-12-01";
  /** The Amazon Resource Name (ARN) of the trust store. */
  trustStoreArn: string;
  /** The revocation IDs of the revocation files you want to remove. */
  revocationIds: number[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionRemoveTrustStoreRevocationsRequestSchema: Schema<ActionRemoveTrustStoreRevocationsRequest> =
  s.object<ActionRemoveTrustStoreRevocationsRequest>(
    {
      action: s.defaulted(s.literal("RemoveTrustStoreRevocations"), "RemoveTrustStoreRevocations"),
      version: s.defaulted(s.literal("2015-12-01"), "2015-12-01"),
      trustStoreArn: s.string(),
      revocationIds: s.array(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        trustStoreArn: "TrustStoreArn",
        revocationIds: "RevocationIds",
      },
    },
    { additionalProperties: s.json() },
  );
