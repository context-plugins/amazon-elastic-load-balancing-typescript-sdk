import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The behavior if the user is not authenticated. The following are possible values: deny - Return
 * an HTTP 401 Unauthorized error. allow - Allow the request to be forwarded to the target.
 * authenticate - Redirect the request to the IdP authorization endpoint. This is the default value.
 */
export const OnUnauthenticatedRequest = {
  Deny: "deny",
  Allow: "allow",
  Authenticate: "authenticate",
} as const;
export type OnUnauthenticatedRequest =
  | (typeof OnUnauthenticatedRequest)[keyof typeof OnUnauthenticatedRequest]
  | (string & {});

export const onUnauthenticatedRequestSchema: EnumSchema<OnUnauthenticatedRequest> =
  s.enumOf<OnUnauthenticatedRequest>(OnUnauthenticatedRequest);
