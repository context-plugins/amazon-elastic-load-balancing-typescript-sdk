import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether trust store CA certificate names are advertised. */
export const AdvertiseTrustStoreCaNames = {
  On: "on",
  Off: "off",
} as const;
export type AdvertiseTrustStoreCaNames =
  | (typeof AdvertiseTrustStoreCaNames)[keyof typeof AdvertiseTrustStoreCaNames]
  | (string & {});

export const advertiseTrustStoreCaNamesSchema: EnumSchema<AdvertiseTrustStoreCaNames> =
  s.enumOf<AdvertiseTrustStoreCaNames>(AdvertiseTrustStoreCaNames);
