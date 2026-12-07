import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type ActionCreateTrustStoreRequest = {
  /** @default "CreateTrustStore" */
  action?: "CreateTrustStore";
  /** @default "2015-12-01" */
  version?: "2015-12-01";
  /**
   * The name of the trust store. This name must be unique per region and can't be changed after
   * creation.
   */
  name: string;
  /** The Amazon S3 bucket for the ca certificates bundle. */
  caCertificatesBundleS3Bucket: string;
  /** The Amazon S3 path for the ca certificates bundle. */
  caCertificatesBundleS3Key: string;
  /**
   * The Amazon S3 object version for the ca certificates bundle. If undefined the current version
   * is used.
   */
  caCertificatesBundleS3ObjectVersion?: string;
  /** The tags to assign to the trust store. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateTrustStoreRequestSchema: Schema<ActionCreateTrustStoreRequest> =
  s.object<ActionCreateTrustStoreRequest>(
    {
      action: s.defaulted(s.literal("CreateTrustStore"), "CreateTrustStore"),
      version: s.defaulted(s.literal("2015-12-01"), "2015-12-01"),
      name: s.string(),
      caCertificatesBundleS3Bucket: s.string(),
      caCertificatesBundleS3Key: s.string(),
      caCertificatesBundleS3ObjectVersion: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        name: "Name",
        caCertificatesBundleS3Bucket: "CaCertificatesBundleS3Bucket",
        caCertificatesBundleS3Key: "CaCertificatesBundleS3Key",
        caCertificatesBundleS3ObjectVersion: "CaCertificatesBundleS3ObjectVersion",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
