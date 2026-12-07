import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionAddListenerCertificatesRequestSchema,
  type ActionAddListenerCertificatesRequest,
} from "../models/action-add-listener-certificates-request.js";
import {
  actionDescribeListenerCertificatesRequestSchema,
  type ActionDescribeListenerCertificatesRequest,
} from "../models/action-describe-listener-certificates-request.js";
import {
  actionRemoveListenerCertificatesRequestSchema,
  type ActionRemoveListenerCertificatesRequest,
} from "../models/action-remove-listener-certificates-request.js";
import type { Servers } from "../servers.js";

export class ListenerCertificate {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Add Listener Certificates
   *
   * @remarks
   * Adds the specified SSL server certificate to the certificate list for the specified HTTPS or
   * TLS listener. If the certificate in already in the certificate list, the call is successful but
   * the certificate is not added again. For more information, see SSL certificates in the
   * Application Load Balancers Guide or Server certificates in the Network Load Balancers Guide.
   *
   * @returns Success
   *
   * @throws {@link ListenerCertificate.AddListenerCertificatesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  addListenerCertificates(
    request: ListenerCertificate.AddListenerCertificatesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ListenerCertificate.AddListenerCertificatesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AddListenerCertificates"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionAddListenerCertificatesRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ListenerCertificate.AddListenerCertificatesError,
      },
      options,
    );
  }

  /**
   * Describe Listener Certificates
   *
   * @remarks
   * Describes the default certificate and the certificate list for the specified HTTPS or TLS
   * listener. If the default certificate is also in the certificate list, it appears twice in the
   * results (once with IsDefault set to true and once with IsDefault set to false). For more
   * information, see SSL certificates in the Application Load Balancers Guide or Server
   * certificates in the Network Load Balancers Guide.
   *
   * @returns Success
   *
   * @throws {@link ListenerCertificate.DescribeListenerCertificatesError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  describeListenerCertificates(
    request: ListenerCertificate.DescribeListenerCertificatesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ListenerCertificate.DescribeListenerCertificatesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeListenerCertificates"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeListenerCertificatesRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ListenerCertificate.DescribeListenerCertificatesError,
      },
      options,
    );
  }

  /**
   * Remove Listener Certificates
   *
   * @remarks
   * Removes the specified certificate from the certificate list for the specified HTTPS or TLS
   * listener.
   *
   * @returns Success
   *
   * @throws {@link ListenerCertificate.RemoveListenerCertificatesError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  removeListenerCertificates(
    request: ListenerCertificate.RemoveListenerCertificatesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ListenerCertificate.RemoveListenerCertificatesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=RemoveListenerCertificates"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionRemoveListenerCertificatesRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ListenerCertificate.RemoveListenerCertificatesError,
      },
      options,
    );
  }
}

export namespace ListenerCertificate {
  export type AddListenerCertificatesRequest = {
    body2: ActionAddListenerCertificatesRequest;
  };

  export class AddListenerCertificatesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<AddListenerCertificatesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeListenerCertificatesRequest = {
    body2: ActionDescribeListenerCertificatesRequest;
  };

  export class DescribeListenerCertificatesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeListenerCertificatesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type RemoveListenerCertificatesRequest = {
    body2: ActionRemoveListenerCertificatesRequest;
  };

  export class RemoveListenerCertificatesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RemoveListenerCertificatesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
