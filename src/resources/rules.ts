import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateRuleRequestSchema,
  type ActionCreateRuleRequest,
} from "../models/action-create-rule-request.js";
import {
  actionDeleteRuleRequestSchema,
  type ActionDeleteRuleRequest,
} from "../models/action-delete-rule-request.js";
import {
  actionDescribeRulesRequestSchema,
  type ActionDescribeRulesRequest,
} from "../models/action-describe-rules-request.js";
import {
  actionModifyRuleRequestSchema,
  type ActionModifyRuleRequest,
} from "../models/action-modify-rule-request.js";
import type { Servers } from "../servers.js";

export class Rules {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Rule
   *
   * @remarks
   * Creates a rule for the specified listener. The listener must be associated with an Application
   * Load Balancer or a dual-stack Network Load Balancer. Each rule consists of a priority, one or
   * more actions, and one or more conditions. Rules are evaluated in priority order, from the
   * lowest value to the highest value. When the conditions for a rule are met, its actions are
   * performed. If the conditions for no rules are met, the actions for the default rule are
   * performed. For more information, see Listener rules in the Application Load Balancers Guide or
   * Listener rules in the Network Load Balancers Guide.
   *
   * @returns Success
   *
   * @throws {@link Rules.CreateRuleError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createRule(
    request: Rules.CreateRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Rules.CreateRuleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateRule"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateRuleRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Rules.CreateRuleError,
      },
      options,
    );
  }

  /**
   * Delete Rule
   *
   * @remarks
   * Deletes the specified rule. You can't delete the default rule.
   *
   * @returns Success
   *
   * @throws {@link Rules.DeleteRuleError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteRule(
    request: Rules.DeleteRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Rules.DeleteRuleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteRule"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteRuleRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Rules.DeleteRuleError,
      },
      options,
    );
  }

  /**
   * Describe Rules
   *
   * @remarks
   * Describes the specified rules or the rules for the specified listener. You must specify either
   * a listener or rules.
   *
   * @returns Success
   *
   * @throws {@link Rules.DescribeRulesError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  describeRules(
    request: Rules.DescribeRulesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Rules.DescribeRulesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeRules"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeRulesRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Rules.DescribeRulesError,
      },
      options,
    );
  }

  /**
   * Modify Rule
   *
   * @remarks
   * Replaces the specified properties of the specified rule. Any properties that you do not specify
   * are unchanged. To add an item to a list, remove an item from a list, or update an item in a
   * list, you must provide the entire list. For example, to add an action, specify a list with the
   * current actions plus the new action.
   *
   * @returns Success
   *
   * @throws {@link Rules.ModifyRuleError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  modifyRule(
    request: Rules.ModifyRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Rules.ModifyRuleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyRule"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionModifyRuleRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Rules.ModifyRuleError,
      },
      options,
    );
  }
}

export namespace Rules {
  export type CreateRuleRequest = {
    body2: ActionCreateRuleRequest;
  };

  export class CreateRuleError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateRuleError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteRuleRequest = {
    body2: ActionDeleteRuleRequest;
  };

  export class DeleteRuleError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRuleError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeRulesRequest = {
    body2: ActionDescribeRulesRequest;
  };

  export class DescribeRulesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeRulesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ModifyRuleRequest = {
    body2: ActionModifyRuleRequest;
  };

  export class ModifyRuleError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ModifyRuleError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
