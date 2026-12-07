import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionDeregisterTargetsRequestSchema,
  type ActionDeregisterTargetsRequest,
} from "../models/action-deregister-targets-request.js";
import {
  actionDescribeTargetHealthRequestSchema,
  type ActionDescribeTargetHealthRequest,
} from "../models/action-describe-target-health-request.js";
import {
  actionRegisterTargetsRequestSchema,
  type ActionRegisterTargetsRequest,
} from "../models/action-register-targets-request.js";
import type { Servers } from "../servers.js";

export class Targets {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Deregister Targets
   *
   * @remarks
   * Deregisters the specified targets from the specified target group. After the targets are
   * deregistered, they no longer receive traffic from the load balancer. The load balancer stops
   * sending requests to targets that are deregistering, but uses connection draining to ensure that
   * in-flight traffic completes on the existing connections. This deregistration delay is
   * configured by default but can be updated for each target group. For more information, see the
   * following: Deregistration delay in the Application Load Balancers User Guide Deregistration
   * delay in the Network Load Balancers User Guide Deregistration delay in the Gateway Load
   * Balancers User Guide Note: If the specified target does not exist, the action returns
   * successfully.
   *
   * @returns Success
   *
   * @throws {@link Targets.DeregisterTargetsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deregisterTargets(
    request: Targets.DeregisterTargetsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Targets.DeregisterTargetsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeregisterTargets"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeregisterTargetsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Targets.DeregisterTargetsError,
      },
      options,
    );
  }

  /**
   * Describe Target Health
   *
   * @remarks
   * Describes the health of the specified targets or all of your targets.
   *
   * @returns Success
   *
   * @throws {@link Targets.DescribeTargetHealth2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  describeTargetHealth2(
    request: Targets.DescribeTargetHealth2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Targets.DescribeTargetHealth2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeTargetHealth"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeTargetHealthRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Targets.DescribeTargetHealth2Error,
      },
      options,
    );
  }

  /**
   * Register Targets
   *
   * @remarks
   * Registers the specified targets with the specified target group. If the target is an EC2
   * instance, it must be in the running state when you register it. By default, the load balancer
   * routes requests to registered targets using the protocol and port for the target group.
   * Alternatively, you can override the port for a target when you register it. You can register
   * each EC2 instance or IP address with the same target group multiple times using different
   * ports. For more information, see the following: Register targets for your Application Load
   * Balancer Register targets for your Network Load Balancer Register targets for your Gateway Load
   * Balancer
   *
   * @returns Success
   *
   * @throws {@link Targets.RegisterTargetsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  registerTargets(
    request: Targets.RegisterTargetsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Targets.RegisterTargetsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=RegisterTargets"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionRegisterTargetsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Targets.RegisterTargetsError,
      },
      options,
    );
  }
}

export namespace Targets {
  export type DeregisterTargetsRequest = {
    body2: ActionDeregisterTargetsRequest;
  };

  export class DeregisterTargetsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeregisterTargetsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeTargetHealth2Request = {
    body2: ActionDescribeTargetHealthRequest;
  };

  export class DescribeTargetHealth2Error extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeTargetHealth2Error> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type RegisterTargetsRequest = {
    body2: ActionRegisterTargetsRequest;
  };

  export class RegisterTargetsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RegisterTargetsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
