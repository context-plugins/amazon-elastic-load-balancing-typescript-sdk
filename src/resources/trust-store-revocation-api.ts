import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionAddTrustStoreRevocationsRequestSchema,
  type ActionAddTrustStoreRevocationsRequest,
} from "../models/action-add-trust-store-revocations-request.js";
import {
  actionDescribeTrustStoreRevocationsRequestSchema,
  type ActionDescribeTrustStoreRevocationsRequest,
} from "../models/action-describe-trust-store-revocations-request.js";
import {
  actionRemoveTrustStoreRevocationsRequestSchema,
  type ActionRemoveTrustStoreRevocationsRequest,
} from "../models/action-remove-trust-store-revocations-request.js";
import type { Servers } from "../servers.js";

export class TrustStoreRevocationApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Add Trust Store Revocations
   *
   * @remarks
   * Adds the specified revocation file to the specified trust store.
   *
   * @returns Success
   *
   * @throws {@link TrustStoreRevocationApi.AddTrustStoreRevocationsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  addTrustStoreRevocations(
    request: TrustStoreRevocationApi.AddTrustStoreRevocationsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, TrustStoreRevocationApi.AddTrustStoreRevocationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AddTrustStoreRevocations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionAddTrustStoreRevocationsRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: TrustStoreRevocationApi.AddTrustStoreRevocationsError,
      },
      options,
    );
  }

  /**
   * Describe Trust Store Revocations
   *
   * @remarks
   * Describes the revocation files in use by the specified trust store or revocation files.
   *
   * @returns Success
   *
   * @throws {@link TrustStoreRevocationApi.DescribeTrustStoreRevocationsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  describeTrustStoreRevocations(
    request: TrustStoreRevocationApi.DescribeTrustStoreRevocationsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, TrustStoreRevocationApi.DescribeTrustStoreRevocationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeTrustStoreRevocations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeTrustStoreRevocationsRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: TrustStoreRevocationApi.DescribeTrustStoreRevocationsError,
      },
      options,
    );
  }

  /**
   * Remove Trust Store Revocations
   *
   * @remarks
   * Removes the specified revocation file from the specified trust store.
   *
   * @returns Success
   *
   * @throws {@link TrustStoreRevocationApi.RemoveTrustStoreRevocationsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  removeTrustStoreRevocations(
    request: TrustStoreRevocationApi.RemoveTrustStoreRevocationsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, TrustStoreRevocationApi.RemoveTrustStoreRevocationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=RemoveTrustStoreRevocations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionRemoveTrustStoreRevocationsRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: TrustStoreRevocationApi.RemoveTrustStoreRevocationsError,
      },
      options,
    );
  }
}

export namespace TrustStoreRevocationApi {
  export type AddTrustStoreRevocationsRequest = {
    body2: ActionAddTrustStoreRevocationsRequest;
  };

  export class AddTrustStoreRevocationsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<AddTrustStoreRevocationsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeTrustStoreRevocationsRequest = {
    body2: ActionDescribeTrustStoreRevocationsRequest;
  };

  export class DescribeTrustStoreRevocationsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeTrustStoreRevocationsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type RemoveTrustStoreRevocationsRequest = {
    body2: ActionRemoveTrustStoreRevocationsRequest;
  };

  export class RemoveTrustStoreRevocationsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RemoveTrustStoreRevocationsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
