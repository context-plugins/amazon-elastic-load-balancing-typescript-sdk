import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteSharedTrustStoreAssociationRequest = {
  /** @default "DeleteSharedTrustStoreAssociation" */
  action?: "DeleteSharedTrustStoreAssociation";
  /** @default "2015-12-01" */
  version?: "2015-12-01";
  /** The Amazon Resource Name (ARN) of the trust store. */
  trustStoreArn: string;
  /** The Amazon Resource Name (ARN) of the resource. */
  resourceArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteSharedTrustStoreAssociationRequestSchema: Schema<ActionDeleteSharedTrustStoreAssociationRequest> =
  s.object<ActionDeleteSharedTrustStoreAssociationRequest>(
    {
      action: s.defaulted(
        s.literal("DeleteSharedTrustStoreAssociation"),
        "DeleteSharedTrustStoreAssociation",
      ),
      version: s.defaulted(s.literal("2015-12-01"), "2015-12-01"),
      trustStoreArn: s.string(),
      resourceArn: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        trustStoreArn: "TrustStoreArn",
        resourceArn: "ResourceArn",
      },
    },
    { additionalProperties: s.json() },
  );
