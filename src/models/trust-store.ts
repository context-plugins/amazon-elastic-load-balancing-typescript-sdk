import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusSchema, type Status } from "./status.js";

export type TrustStore = {
  /** The name of the trust store. */
  name?: string;
  /** The Amazon Resource Name (ARN) of the trust store. */
  trustStoreArn?: string;
  /** The current status of the trust store. */
  status?: Status;
  /** The number of ca certificates in the trust store. */
  numberOfCaCertificates?: number;
  /** The number of revoked certificates in the trust store. */
  totalRevokedEntries?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trustStoreSchema: Schema<TrustStore> = s.object<TrustStore>(
  {
    name: s.optional(s.string()),
    trustStoreArn: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusSchema)),
    numberOfCaCertificates: s.optional(s.int()),
    totalRevokedEntries: s.optional(s.int()),
    _keysMap: {
      name: "Name",
      trustStoreArn: "TrustStoreArn",
      status: "Status",
      numberOfCaCertificates: "NumberOfCaCertificates",
      totalRevokedEntries: "TotalRevokedEntries",
    },
  },
  { additionalProperties: s.json() },
);
