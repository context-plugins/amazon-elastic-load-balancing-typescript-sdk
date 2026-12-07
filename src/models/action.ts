import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  authenticateCognitoActionConfigSchema,
  type AuthenticateCognitoActionConfig,
} from "./authenticate-cognito-action-config.js";
import {
  authenticateOidcActionConfigSchema,
  type AuthenticateOidcActionConfig,
} from "./authenticate-oidc-action-config.js";
import {
  fixedResponseActionConfigSchema,
  type FixedResponseActionConfig,
} from "./fixed-response-action-config.js";
import { forwardActionConfigSchema, type ForwardActionConfig } from "./forward-action-config.js";
import {
  jwtValidationActionConfigSchema,
  type JwtValidationActionConfig,
} from "./jwt-validation-action-config.js";
import { redirectActionConfigSchema, type RedirectActionConfig } from "./redirect-action-config.js";
import { typeSchema, type Type } from "./type.js";

export type Action = {
  /** The type of action. */
  type: Type;
  /**
   * The Amazon Resource Name (ARN) of the target group. Specify only when Type is forward and you
   * want to route to a single target group. To route to multiple target groups, you must use
   * ForwardConfig instead.
   */
  targetGroupArn?: string;
  authenticateOidcConfig?: AuthenticateOidcActionConfig;
  authenticateCognitoConfig?: AuthenticateCognitoActionConfig;
  /**
   * The order for the action. This value is required for rules with multiple actions. The action
   * with the lowest value for order is performed first.
   */
  order?: number;
  redirectConfig?: RedirectActionConfig;
  fixedResponseConfig?: FixedResponseActionConfig;
  forwardConfig?: ForwardActionConfig;
  jwtValidationConfig?: JwtValidationActionConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionSchema: Schema<Action> = s.object<Action>(
  {
    type: typeSchema,
    targetGroupArn: s.optional(s.string()),
    authenticateOidcConfig: s.optional(s.lazy(() => authenticateOidcActionConfigSchema)),
    authenticateCognitoConfig: s.optional(s.lazy(() => authenticateCognitoActionConfigSchema)),
    order: s.optional(s.int()),
    redirectConfig: s.optional(s.lazy(() => redirectActionConfigSchema)),
    fixedResponseConfig: s.optional(s.lazy(() => fixedResponseActionConfigSchema)),
    forwardConfig: s.optional(s.lazy(() => forwardActionConfigSchema)),
    jwtValidationConfig: s.optional(s.lazy(() => jwtValidationActionConfigSchema)),
    _keysMap: {
      type: "Type",
      targetGroupArn: "TargetGroupArn",
      authenticateOidcConfig: "AuthenticateOidcConfig",
      authenticateCognitoConfig: "AuthenticateCognitoConfig",
      order: "Order",
      redirectConfig: "RedirectConfig",
      fixedResponseConfig: "FixedResponseConfig",
      forwardConfig: "ForwardConfig",
      jwtValidationConfig: "JwtValidationConfig",
    },
  },
  { additionalProperties: s.json() },
);
