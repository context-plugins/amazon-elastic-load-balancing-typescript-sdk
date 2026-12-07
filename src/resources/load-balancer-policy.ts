import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateLoadBalancerPolicyRequestSchema,
  type ActionCreateLoadBalancerPolicyRequest,
} from "../models/action-create-load-balancer-policy-request.js";
import {
  actionDeleteLoadBalancerPolicyRequestSchema,
  type ActionDeleteLoadBalancerPolicyRequest,
} from "../models/action-delete-load-balancer-policy-request.js";
import {
  actionDescribeLoadBalancerPoliciesRequestSchema,
  type ActionDescribeLoadBalancerPoliciesRequest,
} from "../models/action-describe-load-balancer-policies-request.js";
import {
  actionSetLoadBalancerPoliciesForBackendServerRequestSchema,
  type ActionSetLoadBalancerPoliciesForBackendServerRequest,
} from "../models/action-set-load-balancer-policies-for-backend-server-request.js";
import type { Servers } from "../servers.js";

export class LoadBalancerPolicy {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Load Balancer Policy
   *
   * @remarks
   * Creates a policy with the specified attributes for the specified load balancer. Policies are
   * settings that are saved for your load balancer and that can be applied to the listener or the
   * application server, depending on the policy type.
   *
   * @returns Success
   *
   * @throws {@link LoadBalancerPolicy.CreateLoadBalancerPolicyError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createLoadBalancerPolicy(
    request: LoadBalancerPolicy.CreateLoadBalancerPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, LoadBalancerPolicy.CreateLoadBalancerPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateLoadBalancerPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionCreateLoadBalancerPolicyRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: LoadBalancerPolicy.CreateLoadBalancerPolicyError,
      },
      options,
    );
  }

  /**
   * Delete Load Balancer Policy
   *
   * @remarks
   * Deletes the specified policy from the specified load balancer. This policy must not be enabled
   * for any listeners.
   *
   * @returns Success
   *
   * @throws {@link LoadBalancerPolicy.DeleteLoadBalancerPolicyError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteLoadBalancerPolicy(
    request: LoadBalancerPolicy.DeleteLoadBalancerPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, LoadBalancerPolicy.DeleteLoadBalancerPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteLoadBalancerPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDeleteLoadBalancerPolicyRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: LoadBalancerPolicy.DeleteLoadBalancerPolicyError,
      },
      options,
    );
  }

  /**
   * Describe Load Balancer Policies
   *
   * @remarks
   * Describes the specified policies. If you specify a load balancer name, the action returns the
   * descriptions of all policies created for the load balancer. If you specify a policy name
   * associated with your load balancer, the action returns the description of that policy. If you
   * don't specify a load balancer name, the action returns descriptions of the specified sample
   * policies, or descriptions of all sample policies. The names of the sample policies have the
   * ELBSample- prefix.
   *
   * @returns Success
   *
   * @throws {@link LoadBalancerPolicy.DescribeLoadBalancerPoliciesError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  describeLoadBalancerPolicies(
    request: LoadBalancerPolicy.DescribeLoadBalancerPoliciesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, LoadBalancerPolicy.DescribeLoadBalancerPoliciesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeLoadBalancerPolicies"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeLoadBalancerPoliciesRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: LoadBalancerPolicy.DescribeLoadBalancerPoliciesError,
      },
      options,
    );
  }

  /**
   * Set Load Balancer Policies For Backend Server
   *
   * @remarks
   * Replaces the set of policies associated with the specified port on which the EC2 instance is
   * listening with a new set of policies. At this time, only the back-end server authentication
   * policy type can be applied to the instance ports; this policy type is composed of multiple
   * public key policies. Each time you use SetLoadBalancerPoliciesForBackendServer to enable the
   * policies, use the PolicyNames parameter to list the policies that you want to enable. You can
   * use DescribeLoadBalancers or DescribeLoadBalancerPolicies to verify that the policy is
   * associated with the EC2 instance. For more information about enabling back-end instance
   * authentication, see Configure Back-end Instance Authentication in the Classic Load Balancers
   * Guide. For more information about Proxy Protocol, see Configure Proxy Protocol Support in the
   * Classic Load Balancers Guide.
   *
   * @returns Success
   *
   * @throws {@link LoadBalancerPolicy.SetLoadBalancerPoliciesForBackendServerError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  setLoadBalancerPoliciesForBackendServer(
    request: LoadBalancerPolicy.SetLoadBalancerPoliciesForBackendServerRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, LoadBalancerPolicy.SetLoadBalancerPoliciesForBackendServerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=SetLoadBalancerPoliciesForBackendServer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionSetLoadBalancerPoliciesForBackendServerRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: LoadBalancerPolicy.SetLoadBalancerPoliciesForBackendServerError,
      },
      options,
    );
  }
}

export namespace LoadBalancerPolicy {
  export type CreateLoadBalancerPolicyRequest = {
    body2: ActionCreateLoadBalancerPolicyRequest;
  };

  export class CreateLoadBalancerPolicyError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error409", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateLoadBalancerPolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
    ];
  }

  export type DeleteLoadBalancerPolicyRequest = {
    body2: ActionDeleteLoadBalancerPolicyRequest;
  };

  export class DeleteLoadBalancerPolicyError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error409", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteLoadBalancerPolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
    ];
  }

  export type DescribeLoadBalancerPoliciesRequest = {
    body2: ActionDescribeLoadBalancerPoliciesRequest;
  };

  export class DescribeLoadBalancerPoliciesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeLoadBalancerPoliciesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type SetLoadBalancerPoliciesForBackendServerRequest = {
    body2: ActionSetLoadBalancerPoliciesForBackendServerRequest;
  };

  export class SetLoadBalancerPoliciesForBackendServerError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error409", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<SetLoadBalancerPoliciesForBackendServerError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
    ];
  }
}
