import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates a shared trust stores association status. */
export const TrustStoreAssociationStatus = {
  Active: "active",
  Removed: "removed",
} as const;
export type TrustStoreAssociationStatus =
  | (typeof TrustStoreAssociationStatus)[keyof typeof TrustStoreAssociationStatus]
  | (string & {});

export const trustStoreAssociationStatusSchema: EnumSchema<TrustStoreAssociationStatus> =
  s.enumOf<TrustStoreAssociationStatus>(TrustStoreAssociationStatus);
