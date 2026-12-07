import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { revocationTypeSchema, type RevocationType } from "./revocation-type.js";

export type RevocationContent = {
  /** The Amazon S3 bucket for the revocation file. */
  s3Bucket?: string;
  /** The Amazon S3 path for the revocation file. */
  s3Key?: string;
  /** The Amazon S3 object version of the revocation file. */
  s3ObjectVersion?: string;
  /** The type of revocation file. */
  revocationType?: RevocationType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const revocationContentSchema: Schema<RevocationContent> = s.object<RevocationContent>(
  {
    s3Bucket: s.optional(s.string()),
    s3Key: s.optional(s.string()),
    s3ObjectVersion: s.optional(s.string()),
    revocationType: s.optional(s.lazy(() => revocationTypeSchema)),
    _keysMap: {
      s3Bucket: "S3Bucket",
      s3Key: "S3Key",
      s3ObjectVersion: "S3ObjectVersion",
      revocationType: "RevocationType",
    },
  },
  { additionalProperties: s.json() },
);
