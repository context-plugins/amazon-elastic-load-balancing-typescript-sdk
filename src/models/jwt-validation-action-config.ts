import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  jwtValidationActionAdditionalClaimSchema,
  type JwtValidationActionAdditionalClaim,
} from "./jwt-validation-action-additional-claim.js";

export type JwtValidationActionConfig = {
  /**
   * The JSON Web Key Set (JWKS) endpoint. This endpoint contains JSON Web Keys (JWK) that are used
   * to validate signatures from the provider. This must be a full URL, including the HTTPS
   * protocol, the domain, and the path. The maximum length is 256 characters.
   */
  jwksEndpoint: string;
  /** The issuer of the JWT. The maximum length is 256 characters. */
  issuer: string;
  /**
   * Additional claims to validate. The maximum size of the list is 10. We validate the exp, iss,
   * nbf, and iat claims by default.
   */
  additionalClaims?: JwtValidationActionAdditionalClaim[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jwtValidationActionConfigSchema: Schema<JwtValidationActionConfig> =
  s.object<JwtValidationActionConfig>(
    {
      jwksEndpoint: s.string(),
      issuer: s.string(),
      additionalClaims: s.optional(s.array(s.lazy(() => jwtValidationActionAdditionalClaimSchema))),
      _keysMap: {
        jwksEndpoint: "JwksEndpoint",
        issuer: "Issuer",
        additionalClaims: "AdditionalClaims",
      },
    },
    { additionalProperties: s.json() },
  );
