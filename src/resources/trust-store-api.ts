import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateTrustStoreRequestSchema,
  type ActionCreateTrustStoreRequest,
} from "../models/action-create-trust-store-request.js";
import {
  actionDeleteTrustStoreRequestSchema,
  type ActionDeleteTrustStoreRequest,
} from "../models/action-delete-trust-store-request.js";
import {
  actionDescribeTrustStoresRequestSchema,
  type ActionDescribeTrustStoresRequest,
} from "../models/action-describe-trust-stores-request.js";
import {
  actionModifyTrustStoreRequestSchema,
  type ActionModifyTrustStoreRequest,
} from "../models/action-modify-trust-store-request.js";
import type { Servers } from "../servers.js";

export class TrustStoreApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Trust Store
   *
   * @remarks
   * Creates a trust store. For more information, see Mutual TLS for Application Load Balancers.
   *
   * @returns Success
   *
   * @throws {@link TrustStoreApi.CreateTrustStoreError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createTrustStore(
    request: TrustStoreApi.CreateTrustStoreRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, TrustStoreApi.CreateTrustStoreError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateTrustStore"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateTrustStoreRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: TrustStoreApi.CreateTrustStoreError,
      },
      options,
    );
  }

  /**
   * Delete Trust Store
   *
   * @remarks
   * Deletes a trust store.
   *
   * @returns Success
   *
   * @throws {@link TrustStoreApi.DeleteTrustStoreError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteTrustStore(
    request: TrustStoreApi.DeleteTrustStoreRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, TrustStoreApi.DeleteTrustStoreError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteTrustStore"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteTrustStoreRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: TrustStoreApi.DeleteTrustStoreError,
      },
      options,
    );
  }

  /**
   * Describe Trust Stores
   *
   * @remarks
   * Describes all trust stores for the specified account.
   *
   * @returns Success
   *
   * @throws {@link TrustStoreApi.DescribeTrustStoresError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  describeTrustStores(
    request: TrustStoreApi.DescribeTrustStoresRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, TrustStoreApi.DescribeTrustStoresError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeTrustStores"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeTrustStoresRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: TrustStoreApi.DescribeTrustStoresError,
      },
      options,
    );
  }

  /**
   * Modify Trust Store
   *
   * @remarks
   * Update the ca certificate bundle for the specified trust store.
   *
   * @returns Success
   *
   * @throws {@link TrustStoreApi.ModifyTrustStoreError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  modifyTrustStore(
    request: TrustStoreApi.ModifyTrustStoreRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, TrustStoreApi.ModifyTrustStoreError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyTrustStore"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionModifyTrustStoreRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: TrustStoreApi.ModifyTrustStoreError,
      },
      options,
    );
  }
}

export namespace TrustStoreApi {
  export type CreateTrustStoreRequest = {
    body2: ActionCreateTrustStoreRequest;
  };

  export class CreateTrustStoreError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateTrustStoreError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteTrustStoreRequest = {
    body2: ActionDeleteTrustStoreRequest;
  };

  export class DeleteTrustStoreError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteTrustStoreError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeTrustStoresRequest = {
    body2: ActionDescribeTrustStoresRequest;
  };

  export class DescribeTrustStoresError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeTrustStoresError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ModifyTrustStoreRequest = {
    body2: ActionModifyTrustStoreRequest;
  };

  export class ModifyTrustStoreError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ModifyTrustStoreError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
