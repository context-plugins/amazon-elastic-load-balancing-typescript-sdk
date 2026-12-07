import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  onUnauthenticatedRequestSchema,
  type OnUnauthenticatedRequest,
} from "./on-unauthenticated-request.js";

export type AuthenticateCognitoActionConfig = {
  /** The Amazon Resource Name (ARN) of the Amazon Cognito user pool. */
  userPoolArn: string;
  /** The ID of the Amazon Cognito user pool client. */
  userPoolClientId: string;
  /** The domain prefix or fully-qualified domain name of the Amazon Cognito user pool. */
  userPoolDomain: string;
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authenticateCognitoActionConfigSchema: Schema<AuthenticateCognitoActionConfig> =
  s.object<AuthenticateCognitoActionConfig>(
    {
      userPoolArn: s.string(),
      userPoolClientId: s.string(),
      userPoolDomain: s.string(),
      sessionCookieName: s.optional(s.string()),
      scope: s.optional(s.string()),
      sessionTimeout: s.optional(s.int()),
      authenticationRequestExtraParams: s.optional(s.record(s.string(), s.string())),
      onUnauthenticatedRequest: s.optional(s.lazy(() => onUnauthenticatedRequestSchema)),
      _keysMap: {
        userPoolArn: "UserPoolArn",
        userPoolClientId: "UserPoolClientId",
        userPoolDomain: "UserPoolDomain",
        sessionCookieName: "SessionCookieName",
        scope: "Scope",
        sessionTimeout: "SessionTimeout",
        authenticationRequestExtraParams: "AuthenticationRequestExtraParams",
        onUnauthenticatedRequest: "OnUnauthenticatedRequest",
      },
    },
    { additionalProperties: s.json() },
  );
