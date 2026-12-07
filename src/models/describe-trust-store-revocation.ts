import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { revocationTypeSchema, type RevocationType } from "./revocation-type.js";

export type DescribeTrustStoreRevocation = {
  /** The Amazon Resource Name (ARN) of the trust store. */
  trustStoreArn?: string;
  /** The revocation ID of a revocation file in use. */
  revocationId?: number;
  /** The type of revocation file. */
  revocationType?: RevocationType;
  /** The number of revoked certificates. */
  numberOfRevokedEntries?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTrustStoreRevocationSchema: Schema<DescribeTrustStoreRevocation> =
  s.object<DescribeTrustStoreRevocation>(
    {
      trustStoreArn: s.optional(s.string()),
      revocationId: s.optional(s.int()),
      revocationType: s.optional(s.lazy(() => revocationTypeSchema)),
      numberOfRevokedEntries: s.optional(s.int()),
      _keysMap: {
        trustStoreArn: "TrustStoreArn",
        revocationId: "RevocationId",
        revocationType: "RevocationType",
        numberOfRevokedEntries: "NumberOfRevokedEntries",
      },
    },
    { additionalProperties: s.json() },
  );
