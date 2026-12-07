import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { formatSchema, type Format } from "./format.js";

export type JwtValidationActionAdditionalClaim = {
  /** The format of the claim value. */
  format: Format;
  /**
   * The name of the claim. You can't specify exp, iss, nbf, or iat because we validate them by
   * default.
   */
  name: string;
  /**
   * The claim value. The maximum size of the list is 10. Each value can be up to 256 characters in
   * length. If the format is space-separated-values, the values can't include spaces.
   */
  values: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jwtValidationActionAdditionalClaimSchema: Schema<JwtValidationActionAdditionalClaim> =
  s.object<JwtValidationActionAdditionalClaim>(
    {
      format: formatSchema,
      name: s.string(),
      values: s.array(s.string()),
      _keysMap: {
        format: "Format",
        name: "Name",
        values: "Values",
      },
    },
    { additionalProperties: s.json() },
  );
