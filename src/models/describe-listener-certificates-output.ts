import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { certificateSchema, type Certificate } from "./certificate.js";

export type DescribeListenerCertificatesOutput = {
  /** Information about the certificates. */
  certificates?: Certificate[];
  /**
   * If there are additional results, this is the marker for the next set of results. Otherwise,
   * this is null.
   */
  nextMarker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeListenerCertificatesOutputSchema: Schema<DescribeListenerCertificatesOutput> =
  s.object<DescribeListenerCertificatesOutput>(
    {
      certificates: s.optional(s.array(s.lazy(() => certificateSchema))),
      nextMarker: s.optional(s.string()),
      _keysMap: {
        certificates: "Certificates",
        nextMarker: "NextMarker",
      },
    },
    { additionalProperties: s.json() },
  );
