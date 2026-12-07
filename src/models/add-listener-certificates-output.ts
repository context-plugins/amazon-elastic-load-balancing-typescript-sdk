import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { certificateSchema, type Certificate } from "./certificate.js";

export type AddListenerCertificatesOutput = {
  /** Information about the certificates in the certificate list. */
  certificates?: Certificate[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addListenerCertificatesOutputSchema: Schema<AddListenerCertificatesOutput> =
  s.object<AddListenerCertificatesOutput>(
    {
      certificates: s.optional(s.array(s.lazy(() => certificateSchema))),
      _keysMap: {
        certificates: "Certificates",
      },
    },
    { additionalProperties: s.json() },
  );
