import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionAttachLoadBalancerToSubnetsRequestSchema,
  type ActionAttachLoadBalancerToSubnetsRequest,
} from "../models/action-attach-load-balancer-to-subnets-request.js";
import {
  actionCreateLoadBalancerRequestSchema,
  type ActionCreateLoadBalancerRequest,
} from "../models/action-create-load-balancer-request.js";
import {
  actionDeleteLoadBalancerRequestSchema,
  type ActionDeleteLoadBalancerRequest,
} from "../models/action-delete-load-balancer-request.js";
import {
  actionDescribeLoadBalancersRequestSchema,
  type ActionDescribeLoadBalancersRequest,
} from "../models/action-describe-load-balancers-request.js";
import {
  actionDetachLoadBalancerFromSubnetsRequestSchema,
  type ActionDetachLoadBalancerFromSubnetsRequest,
} from "../models/action-detach-load-balancer-from-subnets-request.js";
import {
  actionModifyLoadBalancerAttributesRequestSchema,
  type ActionModifyLoadBalancerAttributesRequest,
} from "../models/action-modify-load-balancer-attributes-request.js";
import type { Servers } from "../servers.js";

export class LoadBalancers {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Attach Load Balancer To Subnets
   *
   * @remarks
   * Adds one or more subnets to the set of configured subnets for the specified load balancer. The
   * load balancer evenly distributes requests across all registered subnets. For more information,
   * see Add or Remove Subnets for Your Load Balancer in a VPC in the Classic Load Balancers Guide.
   *
   * @returns Success
   *
   * @throws {@link LoadBalancers.AttachLoadBalancerToSubnetsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  attachLoadBalancerToSubnets(
    request: LoadBalancers.AttachLoadBalancerToSubnetsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, LoadBalancers.AttachLoadBalancerToSubnetsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=AttachLoadBalancerToSubnets"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionAttachLoadBalancerToSubnetsRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: LoadBalancers.AttachLoadBalancerToSubnetsError,
      },
      options,
    );
  }

  /**
   * Create Load Balancer
   *
   * @remarks
   * Creates an Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. For more
   * information, see the following: Application Load Balancers Network Load Balancers Gateway Load
   * Balancers This operation is idempotent, which means that it completes at most one time. If you
   * attempt to create multiple load balancers with the same settings, each call succeeds.
   *
   * @returns Success
   *
   * @throws {@link LoadBalancers.CreateLoadBalancerError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createLoadBalancer(
    request: LoadBalancers.CreateLoadBalancerRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, LoadBalancers.CreateLoadBalancerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateLoadBalancer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateLoadBalancerRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: LoadBalancers.CreateLoadBalancerError,
      },
      options,
    );
  }

  /**
   * Delete Load Balancer
   *
   * @remarks
   * Deletes the specified Application Load Balancer, Network Load Balancer, or Gateway Load
   * Balancer. Deleting a load balancer also deletes its listeners. You can't delete a load balancer
   * if deletion protection is enabled. If the load balancer does not exist or has already been
   * deleted, the call succeeds. Deleting a load balancer does not affect its registered targets.
   * For example, your EC2 instances continue to run and are still registered to their target
   * groups. If you no longer need these EC2 instances, you can stop or terminate them.
   *
   * @returns Success
   *
   * @throws {@link LoadBalancers.DeleteLoadBalancerError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteLoadBalancer(
    request: LoadBalancers.DeleteLoadBalancerRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, LoadBalancers.DeleteLoadBalancerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteLoadBalancer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteLoadBalancerRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: LoadBalancers.DeleteLoadBalancerError,
      },
      options,
    );
  }

  /**
   * Describe Load Balancers
   *
   * @remarks
   * Describes the specified load balancers or all of your load balancers.
   *
   * @returns Success
   *
   * @throws {@link LoadBalancers.DescribeLoadBalancersError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  describeLoadBalancers(
    request: LoadBalancers.DescribeLoadBalancersRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, LoadBalancers.DescribeLoadBalancersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeLoadBalancers"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeLoadBalancersRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: LoadBalancers.DescribeLoadBalancersError,
      },
      options,
    );
  }

  /**
   * Detach Load Balancer From Subnets
   *
   * @remarks
   * Removes the specified subnets from the set of configured subnets for the load balancer. After a
   * subnet is removed, all EC2 instances registered with the load balancer in the removed subnet go
   * into the OutOfService state. Then, the load balancer balances the traffic among the remaining
   * routable subnets.
   *
   * @returns Success
   *
   * @throws {@link LoadBalancers.DetachLoadBalancerFromSubnetsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  detachLoadBalancerFromSubnets(
    request: LoadBalancers.DetachLoadBalancerFromSubnetsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, LoadBalancers.DetachLoadBalancerFromSubnetsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DetachLoadBalancerFromSubnets"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDetachLoadBalancerFromSubnetsRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: LoadBalancers.DetachLoadBalancerFromSubnetsError,
      },
      options,
    );
  }

  /**
   * Modify Load Balancer Attributes
   *
   * @remarks
   * Modifies the specified attributes of the specified Application Load Balancer, Network Load
   * Balancer, or Gateway Load Balancer. If any of the specified attributes can't be modified as
   * requested, the call fails. Any existing attributes that you do not modify retain their current
   * values.
   *
   * @returns Success
   *
   * @throws {@link LoadBalancers.ModifyLoadBalancerAttributesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  modifyLoadBalancerAttributes(
    request: LoadBalancers.ModifyLoadBalancerAttributesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, LoadBalancers.ModifyLoadBalancerAttributesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyLoadBalancerAttributes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionModifyLoadBalancerAttributesRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: LoadBalancers.ModifyLoadBalancerAttributesError,
      },
      options,
    );
  }
}

export namespace LoadBalancers {
  export type AttachLoadBalancerToSubnetsRequest = {
    body2: ActionAttachLoadBalancerToSubnetsRequest;
  };

  export class AttachLoadBalancerToSubnetsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error409", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<AttachLoadBalancerToSubnetsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
    ];
  }

  export type CreateLoadBalancerRequest = {
    body2: ActionCreateLoadBalancerRequest;
  };

  export class CreateLoadBalancerError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateLoadBalancerError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteLoadBalancerRequest = {
    body2: ActionDeleteLoadBalancerRequest;
  };

  export class DeleteLoadBalancerError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteLoadBalancerError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeLoadBalancersRequest = {
    body2: ActionDescribeLoadBalancersRequest;
  };

  export class DescribeLoadBalancersError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeLoadBalancersError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DetachLoadBalancerFromSubnetsRequest = {
    body2: ActionDetachLoadBalancerFromSubnetsRequest;
  };

  export class DetachLoadBalancerFromSubnetsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error409", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DetachLoadBalancerFromSubnetsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
    ];
  }

  export type ModifyLoadBalancerAttributesRequest = {
    body2: ActionModifyLoadBalancerAttributesRequest;
  };

  export class ModifyLoadBalancerAttributesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ModifyLoadBalancerAttributesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
