import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionModifyTrustStoreRequest = {
  /** @default "ModifyTrustStore" */
  action?: "ModifyTrustStore";
  /** @default "2015-12-01" */
  version?: "2015-12-01";
  /** The Amazon Resource Name (ARN) of the trust store. */
  trustStoreArn: string;
  /** The Amazon S3 bucket for the ca certificates bundle. */
  caCertificatesBundleS3Bucket: string;
  /** The Amazon S3 path for the ca certificates bundle. */
  caCertificatesBundleS3Key: string;
  /**
   * The Amazon S3 object version for the ca certificates bundle. If undefined the current version
   * is used.
   */
  caCertificatesBundleS3ObjectVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyTrustStoreRequestSchema: Schema<ActionModifyTrustStoreRequest> =
  s.object<ActionModifyTrustStoreRequest>(
    {
      action: s.defaulted(s.literal("ModifyTrustStore"), "ModifyTrustStore"),
      version: s.defaulted(s.literal("2015-12-01"), "2015-12-01"),
      trustStoreArn: s.string(),
      caCertificatesBundleS3Bucket: s.string(),
      caCertificatesBundleS3Key: s.string(),
      caCertificatesBundleS3ObjectVersion: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        trustStoreArn: "TrustStoreArn",
        caCertificatesBundleS3Bucket: "CaCertificatesBundleS3Bucket",
        caCertificatesBundleS3Key: "CaCertificatesBundleS3Key",
        caCertificatesBundleS3ObjectVersion: "CaCertificatesBundleS3ObjectVersion",
      },
    },
    { additionalProperties: s.json() },
  );
