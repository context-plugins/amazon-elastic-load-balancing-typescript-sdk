import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { revocationContentSchema, type RevocationContent } from "./revocation-content.js";

export type ActionAddTrustStoreRevocationsRequest = {
  /** @default "AddTrustStoreRevocations" */
  action?: "AddTrustStoreRevocations";
  /** @default "2015-12-01" */
  version?: "2015-12-01";
  /** The Amazon Resource Name (ARN) of the trust store. */
  trustStoreArn: string;
  /** The revocation file to add. */
  revocationContents?: RevocationContent[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionAddTrustStoreRevocationsRequestSchema: Schema<ActionAddTrustStoreRevocationsRequest> =
  s.object<ActionAddTrustStoreRevocationsRequest>(
    {
      action: s.defaulted(s.literal("AddTrustStoreRevocations"), "AddTrustStoreRevocations"),
      version: s.defaulted(s.literal("2015-12-01"), "2015-12-01"),
      trustStoreArn: s.string(),
      revocationContents: s.optional(s.array(s.lazy(() => revocationContentSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        trustStoreArn: "TrustStoreArn",
        revocationContents: "RevocationContents",
      },
    },
    { additionalProperties: s.json() },
  );
