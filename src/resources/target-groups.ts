import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateTargetGroupRequestSchema,
  type ActionCreateTargetGroupRequest,
} from "../models/action-create-target-group-request.js";
import {
  actionDeleteTargetGroupRequestSchema,
  type ActionDeleteTargetGroupRequest,
} from "../models/action-delete-target-group-request.js";
import {
  actionDescribeTargetGroupsRequestSchema,
  type ActionDescribeTargetGroupsRequest,
} from "../models/action-describe-target-groups-request.js";
import {
  actionModifyTargetGroupRequestSchema,
  type ActionModifyTargetGroupRequest,
} from "../models/action-modify-target-group-request.js";
import type { Servers } from "../servers.js";

export class TargetGroups {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Target Group
   *
   * @remarks
   * Creates a target group. For more information, see the following: Target groups for your
   * Application Load Balancers Target groups for your Network Load Balancers Target groups for your
   * Gateway Load Balancers This operation is idempotent, which means that it completes at most one
   * time. If you attempt to create multiple target groups with the same settings, each call
   * succeeds.
   *
   * @returns Success
   *
   * @throws {@link TargetGroups.CreateTargetGroupError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createTargetGroup(
    request: TargetGroups.CreateTargetGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, TargetGroups.CreateTargetGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateTargetGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateTargetGroupRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: TargetGroups.CreateTargetGroupError,
      },
      options,
    );
  }

  /**
   * Delete Target Group
   *
   * @remarks
   * Deletes the specified target group. You can delete a target group if it is not referenced by
   * any actions. Deleting a target group also deletes any associated health checks. Deleting a
   * target group does not affect its registered targets. For example, any EC2 instances continue to
   * run until you stop or terminate them.
   *
   * @returns Success
   *
   * @throws {@link TargetGroups.DeleteTargetGroupError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteTargetGroup(
    request: TargetGroups.DeleteTargetGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, TargetGroups.DeleteTargetGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteTargetGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteTargetGroupRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: TargetGroups.DeleteTargetGroupError,
      },
      options,
    );
  }

  /**
   * Describe Target Groups
   *
   * @remarks
   * Describes the specified target groups or all of your target groups. By default, all target
   * groups are described. Alternatively, you can specify one of the following to filter the
   * results: the ARN of the load balancer, the names of one or more target groups, or the ARNs of
   * one or more target groups.
   *
   * @returns Success
   *
   * @throws {@link TargetGroups.DescribeTargetGroupsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  describeTargetGroups(
    request: TargetGroups.DescribeTargetGroupsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, TargetGroups.DescribeTargetGroupsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeTargetGroups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeTargetGroupsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: TargetGroups.DescribeTargetGroupsError,
      },
      options,
    );
  }

  /**
   * Modify Target Group
   *
   * @remarks
   * Modifies the health checks used when evaluating the health state of the targets in the
   * specified target group.
   *
   * @returns Success
   *
   * @throws {@link TargetGroups.ModifyTargetGroupError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  modifyTargetGroup(
    request: TargetGroups.ModifyTargetGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, TargetGroups.ModifyTargetGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyTargetGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionModifyTargetGroupRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: TargetGroups.ModifyTargetGroupError,
      },
      options,
    );
  }
}

export namespace TargetGroups {
  export type CreateTargetGroupRequest = {
    body2: ActionCreateTargetGroupRequest;
  };

  export class CreateTargetGroupError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateTargetGroupError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteTargetGroupRequest = {
    body2: ActionDeleteTargetGroupRequest;
  };

  export class DeleteTargetGroupError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteTargetGroupError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeTargetGroupsRequest = {
    body2: ActionDescribeTargetGroupsRequest;
  };

  export class DescribeTargetGroupsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeTargetGroupsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ModifyTargetGroupRequest = {
    body2: ActionModifyTargetGroupRequest;
  };

  export class ModifyTargetGroupError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ModifyTargetGroupError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
