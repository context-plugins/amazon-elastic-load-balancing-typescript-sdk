import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { certificateSchema, type Certificate } from "./certificate.js";

export type RemoveListenerCertificatesInput = {
  /** The Amazon Resource Name (ARN) of the listener. */
  listenerArn: string;
  /**
   * The certificate to remove. You can specify one certificate per call. Set CertificateArn to the
   * certificate ARN but do not set IsDefault.
   */
  certificates: Certificate[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const removeListenerCertificatesInputSchema: Schema<RemoveListenerCertificatesInput> =
  s.object<RemoveListenerCertificatesInput>(
    {
      listenerArn: s.string(),
      certificates: s.array(s.lazy(() => certificateSchema)),
      _keysMap: {
        listenerArn: "ListenerArn",
        certificates: "Certificates",
      },
    },
    { additionalProperties: s.json() },
  );
