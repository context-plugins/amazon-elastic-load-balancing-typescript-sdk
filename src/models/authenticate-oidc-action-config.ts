import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  onUnauthenticatedRequestSchema,
  type OnUnauthenticatedRequest,
} from "./on-unauthenticated-request.js";

export type AuthenticateOidcActionConfig = {
  /**
   * The OIDC issuer identifier of the IdP. This must be a full URL, including the HTTPS protocol,
   * the domain, and the path.
   */
  issuer: string;
  /**
   * The authorization endpoint of the IdP. This must be a full URL, including the HTTPS protocol,
   * the domain, and the path.
   */
  authorizationEndpoint: string;
  /**
   * The token endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the
   * domain, and the path.
   */
  tokenEndpoint: string;
  /**
   * The user info endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the
   * domain, and the path.
   */
  userInfoEndpoint: string;
  /** The OAuth 2.0 client identifier. */
  clientId: string;
  /**
   * The OAuth 2.0 client secret. This parameter is required if you are creating a rule. If you are
   * modifying a rule, you can omit this parameter if you set UseExistingClientSecret to true.
   */
  clientSecret?: string;
  /**
   * The name of the cookie used to maintain session information. The default is
   * AWSELBAuthSessionCookie.
   */
  sessionCookieName?: string;
  /**
   * The set of user claims to be requested from the IdP. The default is openid. To verify which
   * scope values your IdP supports and how to separate multiple values, see the documentation for
   * your IdP.
   */
  scope?: string;
  /**
   * The maximum duration of the authentication session, in seconds. The default is 604800 seconds
   * (7 days).
   */
  sessionTimeout?: number;
  /**
   * The query parameters (up to 10) to include in the redirect request to the authorization
   * endpoint.
   */
  authenticationRequestExtraParams?: Record<string, string>;
  /**
   * The behavior if the user is not authenticated. The following are possible values: deny - Return
   * an HTTP 401 Unauthorized error. allow - Allow the request to be forwarded to the target.
   * authenticate - Redirect the request to the IdP authorization endpoint. This is the default
   * value.
   */
  onUnauthenticatedRequest?: OnUnauthenticatedRequest;
  /**
   * Indicates whether to use the existing client secret when modifying a rule. If you are creating
   * a rule, you can omit this parameter or set it to false.
   */
  useExistingClientSecret?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authenticateOidcActionConfigSchema: Schema<AuthenticateOidcActionConfig> =
  s.object<AuthenticateOidcActionConfig>(
    {
      issuer: s.string(),
      authorizationEndpoint: s.string(),
      tokenEndpoint: s.string(),
      userInfoEndpoint: s.string(),
      clientId: s.string(),
      clientSecret: s.optional(s.string()),
      sessionCookieName: s.optional(s.string()),
      scope: s.optional(s.string()),
      sessionTimeout: s.optional(s.int()),
      authenticationRequestExtraParams: s.optional(s.record(s.string(), s.string())),
      onUnauthenticatedRequest: s.optional(s.lazy(() => onUnauthenticatedRequestSchema)),
      useExistingClientSecret: s.optional(s.boolean()),
      _keysMap: {
        issuer: "Issuer",
        authorizationEndpoint: "AuthorizationEndpoint",
        tokenEndpoint: "TokenEndpoint",
        userInfoEndpoint: "UserInfoEndpoint",
        clientId: "ClientId",
        clientSecret: "ClientSecret",
        sessionCookieName: "SessionCookieName",
        scope: "Scope",
        sessionTimeout: "SessionTimeout",
        authenticationRequestExtraParams: "AuthenticationRequestExtraParams",
        onUnauthenticatedRequest: "OnUnauthenticatedRequest",
        useExistingClientSecret: "UseExistingClientSecret",
      },
    },
    { additionalProperties: s.json() },
  );
