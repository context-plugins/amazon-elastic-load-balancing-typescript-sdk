import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateListenerRequestSchema,
  type ActionCreateListenerRequest,
} from "../models/action-create-listener-request.js";
import {
  actionDeleteListenerRequestSchema,
  type ActionDeleteListenerRequest,
} from "../models/action-delete-listener-request.js";
import {
  actionDescribeListenersRequestSchema,
  type ActionDescribeListenersRequest,
} from "../models/action-describe-listeners-request.js";
import {
  actionModifyListenerRequestSchema,
  type ActionModifyListenerRequest,
} from "../models/action-modify-listener-request.js";
import type { Servers } from "../servers.js";

export class Listeners {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Listener
   *
   * @remarks
   * Creates a listener for the specified Application Load Balancer, Network Load Balancer, or
   * Gateway Load Balancer. For more information, see the following: Listeners for your Application
   * Load Balancers Listeners for your Network Load Balancers Listeners for your Gateway Load
   * Balancers This operation is idempotent, which means that it completes at most one time. If you
   * attempt to create multiple listeners with the same settings, each call succeeds.
   *
   * @returns Success
   *
   * @throws {@link Listeners.CreateListenerError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createListener(
    request: Listeners.CreateListenerRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Listeners.CreateListenerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateListener"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateListenerRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Listeners.CreateListenerError,
      },
      options,
    );
  }

  /**
   * Delete Listener
   *
   * @remarks
   * Deletes the specified listener. Alternatively, your listener is deleted when you delete the
   * load balancer to which it is attached.
   *
   * @returns Success
   *
   * @throws {@link Listeners.DeleteListenerError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteListener(
    request: Listeners.DeleteListenerRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Listeners.DeleteListenerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteListener"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteListenerRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Listeners.DeleteListenerError,
      },
      options,
    );
  }

  /**
   * Describe Listeners
   *
   * @remarks
   * Describes the specified listeners or the listeners for the specified Application Load Balancer,
   * Network Load Balancer, or Gateway Load Balancer. You must specify either a load balancer or one
   * or more listeners.
   *
   * @returns Success
   *
   * @throws {@link Listeners.DescribeListenersError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  describeListeners(
    request: Listeners.DescribeListenersRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Listeners.DescribeListenersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeListeners"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeListenersRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Listeners.DescribeListenersError,
      },
      options,
    );
  }

  /**
   * Modify Listener
   *
   * @remarks
   * Replaces the specified properties of the specified listener. Any properties that you do not
   * specify remain unchanged. Changing the protocol from HTTPS to HTTP, or from TLS to TCP, removes
   * the security policy and default certificate properties. If you change the protocol from HTTP to
   * HTTPS, or from TCP to TLS, you must add the security policy and default certificate properties.
   * To add an item to a list, remove an item from a list, or update an item in a list, you must
   * provide the entire list. For example, to add an action, specify a list with the current actions
   * plus the new action.
   *
   * @returns Success
   *
   * @throws {@link Listeners.ModifyListenerError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  modifyListener(
    request: Listeners.ModifyListenerRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Listeners.ModifyListenerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyListener"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionModifyListenerRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Listeners.ModifyListenerError,
      },
      options,
    );
  }
}

export namespace Listeners {
  export type CreateListenerRequest = {
    body2: ActionCreateListenerRequest;
  };

  export class CreateListenerError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateListenerError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteListenerRequest = {
    body2: ActionDeleteListenerRequest;
  };

  export class DeleteListenerError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteListenerError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeListenersRequest = {
    body2: ActionDescribeListenersRequest;
  };

  export class DescribeListenersError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeListenersError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ModifyListenerRequest = {
    body2: ActionModifyListenerRequest;
  };

  export class ModifyListenerError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ModifyListenerError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
