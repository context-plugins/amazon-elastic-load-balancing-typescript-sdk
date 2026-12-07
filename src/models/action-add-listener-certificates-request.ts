import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { certificateSchema, type Certificate } from "./certificate.js";

export type ActionAddListenerCertificatesRequest = {
  /** @default "AddListenerCertificates" */
  action?: "AddListenerCertificates";
  /** @default "2015-12-01" */
  version?: "2015-12-01";
  /** The Amazon Resource Name (ARN) of the listener. */
  listenerArn: string;
  /**
   * The certificate to add. You can specify one certificate per call. Set CertificateArn to the
   * certificate ARN but do not set IsDefault.
   */
  certificates: Certificate[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionAddListenerCertificatesRequestSchema: Schema<ActionAddListenerCertificatesRequest> =
  s.object<ActionAddListenerCertificatesRequest>(
    {
      action: s.defaulted(s.literal("AddListenerCertificates"), "AddListenerCertificates"),
      version: s.defaulted(s.literal("2015-12-01"), "2015-12-01"),
      listenerArn: s.string(),
      certificates: s.array(s.lazy(() => certificateSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        listenerArn: "ListenerArn",
        certificates: "Certificates",
      },
    },
    { additionalProperties: s.json() },
  );
