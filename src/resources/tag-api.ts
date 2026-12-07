import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { actionAddTagsRequestSchema, type ActionAddTagsRequest } from "../models/action-add-tags-request.js";
import {
  actionDescribeTagsRequestSchema,
  type ActionDescribeTagsRequest,
} from "../models/action-describe-tags-request.js";
import {
  actionRemoveTagsRequestSchema,
  type ActionRemoveTagsRequest,
} from "../models/action-remove-tags-request.js";
import type { Servers } from "../servers.js";

export class TagApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Add Tags
   *
   * @remarks
   * Adds the specified tags to the specified Elastic Load Balancing resource. You can tag your
   * Application Load Balancers, Network Load Balancers, Gateway Load Balancers, target groups,
   * trust stores, listeners, and rules. Each tag consists of a key and an optional value. If a
   * resource already has a tag with the same key, AddTags updates its value.
   *
   * @returns Success
   *
   * @throws {@link TagApi.AddTagsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  addTags(
    request: TagApi.AddTagsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, TagApi.AddTagsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AddTags"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionAddTagsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: TagApi.AddTagsError,
      },
      options,
    );
  }

  /**
   * Describe Tags
   *
   * @remarks
   * Describes the tags for the specified Elastic Load Balancing resources. You can describe the
   * tags for one or more Application Load Balancers, Network Load Balancers, Gateway Load
   * Balancers, target groups, listeners, or rules.
   *
   * @returns Success
   *
   * @throws {@link TagApi.DescribeTagsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  describeTags(
    request: TagApi.DescribeTagsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, TagApi.DescribeTagsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeTags"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeTagsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: TagApi.DescribeTagsError,
      },
      options,
    );
  }

  /**
   * Remove Tags
   *
   * @remarks
   * Removes the specified tags from the specified Elastic Load Balancing resources. You can remove
   * the tags for one or more Application Load Balancers, Network Load Balancers, Gateway Load
   * Balancers, target groups, listeners, or rules.
   *
   * @returns Success
   *
   * @throws {@link TagApi.RemoveTagsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  removeTags(
    request: TagApi.RemoveTagsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, TagApi.RemoveTagsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=RemoveTags"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionRemoveTagsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: TagApi.RemoveTagsError,
      },
      options,
    );
  }
}

export namespace TagApi {
  export type AddTagsRequest = {
    body2: ActionAddTagsRequest;
  };

  export class AddTagsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<AddTagsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeTagsRequest = {
    body2: ActionDescribeTagsRequest;
  };

  export class DescribeTagsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeTagsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type RemoveTagsRequest = {
    body2: ActionRemoveTagsRequest;
  };

  export class RemoveTagsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RemoveTagsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
