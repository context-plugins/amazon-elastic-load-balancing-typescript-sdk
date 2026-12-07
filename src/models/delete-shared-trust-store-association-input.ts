import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteSharedTrustStoreAssociationInput = {
  /** The Amazon Resource Name (ARN) of the trust store. */
  trustStoreArn: string;
  /** The Amazon Resource Name (ARN) of the resource. */
  resourceArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteSharedTrustStoreAssociationInputSchema: Schema<DeleteSharedTrustStoreAssociationInput> =
  s.object<DeleteSharedTrustStoreAssociationInput>(
    {
      trustStoreArn: s.string(),
      resourceArn: s.string(),
      _keysMap: {
        trustStoreArn: "TrustStoreArn",
        resourceArn: "ResourceArn",
      },
    },
    { additionalProperties: s.json() },
  );
