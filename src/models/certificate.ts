import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Certificate = {
  /** The Amazon Resource Name (ARN) of the certificate. */
  certificateArn?: string;
  /**
   * Indicates whether the certificate is the default certificate. Do not set this value when
   * specifying a certificate as an input. This value is not included in the output when describing
   * a listener, but is included when describing listener certificates.
   */
  isDefault?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const certificateSchema: Schema<Certificate> = s.object<Certificate>(
  {
    certificateArn: s.optional(s.string()),
    isDefault: s.optional(s.boolean()),
    _keysMap: {
      certificateArn: "CertificateArn",
      isDefault: "IsDefault",
    },
  },
  { additionalProperties: s.json() },
);
