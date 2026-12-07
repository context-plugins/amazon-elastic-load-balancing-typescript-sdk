import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of revocation file. */
export const RevocationType = {
  Crl: "CRL",
} as const;
export type RevocationType = (typeof RevocationType)[keyof typeof RevocationType] | (string & {});

export const revocationTypeSchema: EnumSchema<RevocationType> = s.enumOf<RevocationType>(RevocationType);
