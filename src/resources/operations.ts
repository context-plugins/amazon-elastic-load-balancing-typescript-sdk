import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionApplySecurityGroupsToLoadBalancerRequestSchema,
  type ActionApplySecurityGroupsToLoadBalancerRequest,
} from "../models/action-apply-security-groups-to-load-balancer-request.js";
import {
  actionConfigureHealthCheckRequestSchema,
  type ActionConfigureHealthCheckRequest,
} from "../models/action-configure-health-check-request.js";
import {
  actionCreateAppCookieStickinessPolicyRequestSchema,
  type ActionCreateAppCookieStickinessPolicyRequest,
} from "../models/action-create-app-cookie-stickiness-policy-request.js";
import {
  actionCreateLbCookieStickinessPolicyRequestSchema,
  type ActionCreateLbCookieStickinessPolicyRequest,
} from "../models/action-create-lb-cookie-stickiness-policy-request.js";
import {
  actionCreateLoadBalancerListenersRequestSchema,
  type ActionCreateLoadBalancerListenersRequest,
} from "../models/action-create-load-balancer-listeners-request.js";
import {
  actionDeleteLoadBalancerListenersRequestSchema,
  type ActionDeleteLoadBalancerListenersRequest,
} from "../models/action-delete-load-balancer-listeners-request.js";
import {
  actionDeleteSharedTrustStoreAssociationRequestSchema,
  type ActionDeleteSharedTrustStoreAssociationRequest,
} from "../models/action-delete-shared-trust-store-association-request.js";
import {
  actionDeregisterInstancesFromLoadBalancerRequestSchema,
  type ActionDeregisterInstancesFromLoadBalancerRequest,
} from "../models/action-deregister-instances-from-load-balancer-request.js";
import {
  actionDescribeAccountLimitsRequestSchema,
  type ActionDescribeAccountLimitsRequest,
} from "../models/action-describe-account-limits-request.js";
import {
  actionDescribeCapacityReservationRequestSchema,
  type ActionDescribeCapacityReservationRequest,
} from "../models/action-describe-capacity-reservation-request.js";
import {
  actionDescribeInstanceHealthRequestSchema,
  type ActionDescribeInstanceHealthRequest,
} from "../models/action-describe-instance-health-request.js";
import {
  actionDescribeListenerAttributesRequestSchema,
  type ActionDescribeListenerAttributesRequest,
} from "../models/action-describe-listener-attributes-request.js";
import {
  actionDescribeLoadBalancerAttributesRequestSchema,
  type ActionDescribeLoadBalancerAttributesRequest,
} from "../models/action-describe-load-balancer-attributes-request.js";
import {
  actionDescribeLoadBalancerPolicyTypesRequestSchema,
  type ActionDescribeLoadBalancerPolicyTypesRequest,
} from "../models/action-describe-load-balancer-policy-types-request.js";
import {
  actionDescribeSslPoliciesRequestSchema,
  type ActionDescribeSslPoliciesRequest,
} from "../models/action-describe-ssl-policies-request.js";
import {
  actionDescribeTargetGroupAttributesRequestSchema,
  type ActionDescribeTargetGroupAttributesRequest,
} from "../models/action-describe-target-group-attributes-request.js";
import {
  actionDescribeTargetHealthRequestSchema,
  type ActionDescribeTargetHealthRequest,
} from "../models/action-describe-target-health-request.js";
import {
  actionDescribeTrustStoreAssociationsRequestSchema,
  type ActionDescribeTrustStoreAssociationsRequest,
} from "../models/action-describe-trust-store-associations-request.js";
import {
  actionDisableAvailabilityZonesForLoadBalancerRequestSchema,
  type ActionDisableAvailabilityZonesForLoadBalancerRequest,
} from "../models/action-disable-availability-zones-for-load-balancer-request.js";
import {
  actionEnableAvailabilityZonesForLoadBalancerRequestSchema,
  type ActionEnableAvailabilityZonesForLoadBalancerRequest,
} from "../models/action-enable-availability-zones-for-load-balancer-request.js";
import {
  actionGetResourcePolicyRequestSchema,
  type ActionGetResourcePolicyRequest,
} from "../models/action-get-resource-policy-request.js";
import {
  actionGetTrustStoreCaCertificatesBundleRequestSchema,
  type ActionGetTrustStoreCaCertificatesBundleRequest,
} from "../models/action-get-trust-store-ca-certificates-bundle-request.js";
import {
  actionGetTrustStoreRevocationContentRequestSchema,
  type ActionGetTrustStoreRevocationContentRequest,
} from "../models/action-get-trust-store-revocation-content-request.js";
import {
  actionModifyCapacityReservationRequestSchema,
  type ActionModifyCapacityReservationRequest,
} from "../models/action-modify-capacity-reservation-request.js";
import {
  actionModifyIpPoolsRequestSchema,
  type ActionModifyIpPoolsRequest,
} from "../models/action-modify-ip-pools-request.js";
import {
  actionModifyListenerAttributesRequestSchema,
  type ActionModifyListenerAttributesRequest,
} from "../models/action-modify-listener-attributes-request.js";
import {
  actionModifyLoadBalancerAttributesRequestSchema,
  type ActionModifyLoadBalancerAttributesRequest,
} from "../models/action-modify-load-balancer-attributes-request.js";
import {
  actionModifyTargetGroupAttributesRequestSchema,
  type ActionModifyTargetGroupAttributesRequest,
} from "../models/action-modify-target-group-attributes-request.js";
import {
  actionRegisterInstancesWithLoadBalancerRequestSchema,
  type ActionRegisterInstancesWithLoadBalancerRequest,
} from "../models/action-register-instances-with-load-balancer-request.js";
import {
  actionSetIpAddressTypeRequestSchema,
  type ActionSetIpAddressTypeRequest,
} from "../models/action-set-ip-address-type-request.js";
import {
  actionSetLoadBalancerListenerSslCertificateRequestSchema,
  type ActionSetLoadBalancerListenerSslCertificateRequest,
} from "../models/action-set-load-balancer-listener-ssl-certificate-request.js";
import {
  actionSetLoadBalancerPoliciesOfListenerRequestSchema,
  type ActionSetLoadBalancerPoliciesOfListenerRequest,
} from "../models/action-set-load-balancer-policies-of-listener-request.js";
import {
  actionSetRulePrioritiesRequestSchema,
  type ActionSetRulePrioritiesRequest,
} from "../models/action-set-rule-priorities-request.js";
import {
  actionSetSecurityGroupsRequestSchema,
  type ActionSetSecurityGroupsRequest,
} from "../models/action-set-security-groups-request.js";
import {
  actionSetSubnetsRequestSchema,
  type ActionSetSubnetsRequest,
} from "../models/action-set-subnets-request.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Apply Security Groups To Load Balancer
   *
   * @remarks
   * Associates one or more security groups with your load balancer in a virtual private cloud
   * (VPC). The specified security groups override the previously associated security groups. For
   * more information, see Security Groups for Load Balancers in a VPC in the Classic Load Balancers
   * Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.ApplySecurityGroupsToLoadBalancerError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  applySecurityGroupsToLoadBalancer(
    request: Operations.ApplySecurityGroupsToLoadBalancerRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ApplySecurityGroupsToLoadBalancerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ApplySecurityGroupsToLoadBalancer"),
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
              schema: actionApplySecurityGroupsToLoadBalancerRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ApplySecurityGroupsToLoadBalancerError,
      },
      options,
    );
  }

  /**
   * Configure Health Check
   *
   * @remarks
   * Specifies the health check settings to use when evaluating the health state of your EC2
   * instances. For more information, see Configure Health Checks for Your Load Balancer in the
   * Classic Load Balancers Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.ConfigureHealthCheckError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  configureHealthCheck(
    request: Operations.ConfigureHealthCheckRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ConfigureHealthCheckError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ConfigureHealthCheck"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionConfigureHealthCheckRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ConfigureHealthCheckError,
      },
      options,
    );
  }

  /**
   * Create App Cookie Stickiness Policy
   *
   * @remarks
   * Generates a stickiness policy with sticky session lifetimes that follow that of an
   * application-generated cookie. This policy can be associated only with HTTP/HTTPS listeners.
   * This policy is similar to the policy created by CreateLBCookieStickinessPolicy, except that the
   * lifetime of the special Elastic Load Balancing cookie, AWSELB, follows the lifetime of the
   * application-generated cookie specified in the policy configuration. The load balancer only
   * inserts a new stickiness cookie when the application response includes a new application
   * cookie. If the application cookie is explicitly removed or expires, the session stops being
   * sticky until a new application cookie is issued. For more information, see
   * Application-Controlled Session Stickiness in the Classic Load Balancers Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateAppCookieStickinessPolicyError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createAppCookieStickinessPolicy(
    request: Operations.CreateAppCookieStickinessPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.CreateAppCookieStickinessPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateAppCookieStickinessPolicy"),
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
              schema: actionCreateAppCookieStickinessPolicyRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.CreateAppCookieStickinessPolicyError,
      },
      options,
    );
  }

  /**
   * Create LBCookie Stickiness Policy
   *
   * @remarks
   * Generates a stickiness policy with sticky session lifetimes controlled by the lifetime of the
   * browser (user-agent) or a specified expiration period. This policy can be associated only with
   * HTTP/HTTPS listeners. When a load balancer implements this policy, the load balancer uses a
   * special cookie to track the instance for each request. When the load balancer receives a
   * request, it first checks to see if this cookie is present in the request. If so, the load
   * balancer sends the request to the application server specified in the cookie. If not, the load
   * balancer sends the request to a server that is chosen based on the existing load-balancing
   * algorithm. A cookie is inserted into the response for binding subsequent requests from the same
   * user to that server. The validity of the cookie is based on the cookie expiration time, which
   * is specified in the policy configuration. For more information, see Duration-Based Session
   * Stickiness in the Classic Load Balancers Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateLbCookieStickinessPolicyError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createLbCookieStickinessPolicy(
    request: Operations.CreateLbCookieStickinessPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.CreateLbCookieStickinessPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateLBCookieStickinessPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionCreateLbCookieStickinessPolicyRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.CreateLbCookieStickinessPolicyError,
      },
      options,
    );
  }

  /**
   * Create Load Balancer Listeners
   *
   * @remarks
   * Creates one or more listeners for the specified load balancer. If a listener with the specified
   * port does not already exist, it is created; otherwise, the properties of the new listener must
   * match the properties of the existing listener. For more information, see Listeners for Your
   * Classic Load Balancer in the Classic Load Balancers Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateLoadBalancerListenersError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createLoadBalancerListeners(
    request: Operations.CreateLoadBalancerListenersRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.CreateLoadBalancerListenersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateLoadBalancerListeners"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionCreateLoadBalancerListenersRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.CreateLoadBalancerListenersError,
      },
      options,
    );
  }

  /**
   * Delete Load Balancer Listeners
   *
   * @remarks
   * Deletes the specified listeners from the specified load balancer.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteLoadBalancerListenersError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteLoadBalancerListeners(
    request: Operations.DeleteLoadBalancerListenersRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DeleteLoadBalancerListenersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteLoadBalancerListeners"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDeleteLoadBalancerListenersRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DeleteLoadBalancerListenersError,
      },
      options,
    );
  }

  /**
   * Delete Shared Trust Store Association
   *
   * @remarks
   * Deletes a shared trust store association.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteSharedTrustStoreAssociationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteSharedTrustStoreAssociation(
    request: Operations.DeleteSharedTrustStoreAssociationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DeleteSharedTrustStoreAssociationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteSharedTrustStoreAssociation"),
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
              schema: actionDeleteSharedTrustStoreAssociationRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DeleteSharedTrustStoreAssociationError,
      },
      options,
    );
  }

  /**
   * Deregister Instances From Load Balancer
   *
   * @remarks
   * Deregisters the specified instances from the specified load balancer. After the instance is
   * deregistered, it no longer receives traffic from the load balancer. You can use
   * DescribeLoadBalancers to verify that the instance is deregistered from the load balancer. For
   * more information, see Register or De-Register EC2 Instances in the Classic Load Balancers
   * Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeregisterInstancesFromLoadBalancerError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deregisterInstancesFromLoadBalancer(
    request: Operations.DeregisterInstancesFromLoadBalancerRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DeregisterInstancesFromLoadBalancerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeregisterInstancesFromLoadBalancer"),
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
              schema: actionDeregisterInstancesFromLoadBalancerRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DeregisterInstancesFromLoadBalancerError,
      },
      options,
    );
  }

  /**
   * Describe Account Limits
   *
   * @remarks
   * Describes the current Elastic Load Balancing resource limits for your Amazon Web Services
   * account. For more information, see the following: Quotas for your Application Load Balancers
   * Quotas for your Network Load Balancers Quotas for your Gateway Load Balancers
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  describeAccountLimits(
    request: Operations.DescribeAccountLimitsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeAccountLimits"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeAccountLimitsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Capacity Reservation
   *
   * @remarks
   * Describes the capacity reservation status for the specified load balancer.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeCapacityReservationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  describeCapacityReservation(
    request: Operations.DescribeCapacityReservationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeCapacityReservationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeCapacityReservation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeCapacityReservationRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeCapacityReservationError,
      },
      options,
    );
  }

  /**
   * Describe Instance Health
   *
   * @remarks
   * Describes the state of the specified instances with respect to the specified load balancer. If
   * no instances are specified, the call describes the state of all instances that are currently
   * registered with the load balancer. If instances are specified, their state is returned even if
   * they are no longer registered with the load balancer. The state of terminated instances is not
   * returned.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeInstanceHealthError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  describeInstanceHealth(
    request: Operations.DescribeInstanceHealthRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeInstanceHealthError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeInstanceHealth"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeInstanceHealthRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeInstanceHealthError,
      },
      options,
    );
  }

  /**
   * Describe Listener Attributes
   *
   * @remarks
   * Describes the attributes for the specified listener.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeListenerAttributesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  describeListenerAttributes(
    request: Operations.DescribeListenerAttributesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeListenerAttributesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeListenerAttributes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeListenerAttributesRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeListenerAttributesError,
      },
      options,
    );
  }

  /**
   * Describe Load Balancer Attributes
   *
   * @remarks
   * Describes the attributes for the specified Application Load Balancer, Network Load Balancer, or
   * Gateway Load Balancer. For more information, see the following: Load balancer attributes in the
   * Application Load Balancers Guide Load balancer attributes in the Network Load Balancers Guide
   * Load balancer attributes in the Gateway Load Balancers Guide
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeLoadBalancerAttributesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  describeLoadBalancerAttributes(
    request: Operations.DescribeLoadBalancerAttributesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeLoadBalancerAttributesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeLoadBalancerAttributes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeLoadBalancerAttributesRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeLoadBalancerAttributesError,
      },
      options,
    );
  }

  /**
   * Describe Load Balancer Policy Types
   *
   * @remarks
   * Describes the specified load balancer policy types or all load balancer policy types. The
   * description of each type indicates how it can be used. For example, some policies can be used
   * only with layer 7 listeners, some policies can be used only with layer 4 listeners, and some
   * policies can be used only with your EC2 instances. You can use CreateLoadBalancerPolicy to
   * create a policy configuration for any of these policy types. Then, depending on the policy
   * type, use either SetLoadBalancerPoliciesOfListener or SetLoadBalancerPoliciesForBackendServer
   * to set the policy.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeLoadBalancerPolicyTypesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  describeLoadBalancerPolicyTypes(
    request: Operations.DescribeLoadBalancerPolicyTypesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeLoadBalancerPolicyTypesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeLoadBalancerPolicyTypes"),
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
              schema: actionDescribeLoadBalancerPolicyTypesRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeLoadBalancerPolicyTypesError,
      },
      options,
    );
  }

  /**
   * Describe SSLPolicies
   *
   * @remarks
   * Describes the specified policies or all policies used for SSL negotiation. For more
   * information, see Security policies in the Application Load Balancers Guide and Security
   * policies in the Network Load Balancers Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeSslPoliciesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  describeSslPolicies(
    request: Operations.DescribeSslPoliciesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeSslPoliciesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeSSLPolicies"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeSslPoliciesRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeSslPoliciesError,
      },
      options,
    );
  }

  /**
   * Describe Target Group Attributes
   *
   * @remarks
   * Describes the attributes for the specified target group. For more information, see the
   * following: Target group attributes in the Application Load Balancers Guide Target group
   * attributes in the Network Load Balancers Guide Target group attributes in the Gateway Load
   * Balancers Guide
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeTargetGroupAttributesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  describeTargetGroupAttributes(
    request: Operations.DescribeTargetGroupAttributesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeTargetGroupAttributesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeTargetGroupAttributes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeTargetGroupAttributesRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeTargetGroupAttributesError,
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
   * @throws {@link Operations.DescribeTargetHealthError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  describeTargetHealth(
    request: Operations.DescribeTargetHealthRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeTargetHealthError> {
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
        errorFactory: Operations.DescribeTargetHealthError,
      },
      options,
    );
  }

  /**
   * Describe Trust Store Associations
   *
   * @remarks
   * Describes all resources associated with the specified trust store.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeTrustStoreAssociationsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  describeTrustStoreAssociations(
    request: Operations.DescribeTrustStoreAssociationsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeTrustStoreAssociationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeTrustStoreAssociations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeTrustStoreAssociationsRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeTrustStoreAssociationsError,
      },
      options,
    );
  }

  /**
   * Disable Availability Zones For Load Balancer
   *
   * @remarks
   * Removes the specified Availability Zones from the set of Availability Zones for the specified
   * load balancer in EC2-Classic or a default VPC. For load balancers in a non-default VPC, use
   * DetachLoadBalancerFromSubnets. There must be at least one Availability Zone registered with a
   * load balancer at all times. After an Availability Zone is removed, all instances registered
   * with the load balancer that are in the removed Availability Zone go into the OutOfService
   * state. Then, the load balancer attempts to equally balance the traffic among its remaining
   * Availability Zones. For more information, see Add or Remove Availability Zones in the Classic
   * Load Balancers Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.DisableAvailabilityZonesForLoadBalancerError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  disableAvailabilityZonesForLoadBalancer(
    request: Operations.DisableAvailabilityZonesForLoadBalancerRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DisableAvailabilityZonesForLoadBalancerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DisableAvailabilityZonesForLoadBalancer"),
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
              schema: actionDisableAvailabilityZonesForLoadBalancerRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DisableAvailabilityZonesForLoadBalancerError,
      },
      options,
    );
  }

  /**
   * Enable Availability Zones For Load Balancer
   *
   * @remarks
   * Adds the specified Availability Zones to the set of Availability Zones for the specified load
   * balancer in EC2-Classic or a default VPC. For load balancers in a non-default VPC, use
   * AttachLoadBalancerToSubnets. The load balancer evenly distributes requests across all its
   * registered Availability Zones that contain instances. For more information, see Add or Remove
   * Availability Zones in the Classic Load Balancers Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.EnableAvailabilityZonesForLoadBalancerError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  enableAvailabilityZonesForLoadBalancer(
    request: Operations.EnableAvailabilityZonesForLoadBalancerRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.EnableAvailabilityZonesForLoadBalancerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=EnableAvailabilityZonesForLoadBalancer"),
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
              schema: actionEnableAvailabilityZonesForLoadBalancerRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.EnableAvailabilityZonesForLoadBalancerError,
      },
      options,
    );
  }

  /**
   * Get Resource Policy
   *
   * @remarks
   * Retrieves the resource policy for a specified resource.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetResourcePolicyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getResourcePolicy(
    request: Operations.GetResourcePolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetResourcePolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetResourcePolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionGetResourcePolicyRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetResourcePolicyError,
      },
      options,
    );
  }

  /**
   * Get Trust Store Ca Certificates Bundle
   *
   * @remarks
   * Retrieves the ca certificate bundle. This action returns a pre-signed S3 URI which is active
   * for ten minutes.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetTrustStoreCaCertificatesBundleError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getTrustStoreCaCertificatesBundle(
    request: Operations.GetTrustStoreCaCertificatesBundleRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetTrustStoreCaCertificatesBundleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetTrustStoreCaCertificatesBundle"),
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
              schema: actionGetTrustStoreCaCertificatesBundleRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetTrustStoreCaCertificatesBundleError,
      },
      options,
    );
  }

  /**
   * Get Trust Store Revocation Content
   *
   * @remarks
   * Retrieves the specified revocation file. This action returns a pre-signed S3 URI which is
   * active for ten minutes.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetTrustStoreRevocationContentError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getTrustStoreRevocationContent(
    request: Operations.GetTrustStoreRevocationContentRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetTrustStoreRevocationContentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetTrustStoreRevocationContent"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionGetTrustStoreRevocationContentRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetTrustStoreRevocationContentError,
      },
      options,
    );
  }

  /**
   * Modify Capacity Reservation
   *
   * @remarks
   * Modifies the capacity reservation of the specified load balancer. When modifying capacity
   * reservation, you must include at least one MinimumLoadBalancerCapacity or
   * ResetCapacityReservation.
   *
   * @returns Success
   *
   * @throws {@link Operations.ModifyCapacityReservationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  modifyCapacityReservation(
    request: Operations.ModifyCapacityReservationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ModifyCapacityReservationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyCapacityReservation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionModifyCapacityReservationRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ModifyCapacityReservationError,
      },
      options,
    );
  }

  /**
   * Modify Ip Pools
   *
   * @remarks
   * [Application Load Balancers] Modify the IP pool associated to a load balancer.
   *
   * @returns Success
   *
   * @throws {@link Operations.ModifyIpPoolsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  modifyIpPools(
    request: Operations.ModifyIpPoolsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ModifyIpPoolsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyIpPools"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionModifyIpPoolsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ModifyIpPoolsError,
      },
      options,
    );
  }

  /**
   * Modify Listener Attributes
   *
   * @remarks
   * Modifies the specified attributes of the specified listener.
   *
   * @returns Success
   *
   * @throws {@link Operations.ModifyListenerAttributesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  modifyListenerAttributes(
    request: Operations.ModifyListenerAttributesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ModifyListenerAttributesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyListenerAttributes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionModifyListenerAttributesRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ModifyListenerAttributesError,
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
   * @throws {@link Operations.ModifyLoadBalancerAttributes2Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  modifyLoadBalancerAttributes2(
    request: Operations.ModifyLoadBalancerAttributes2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ModifyLoadBalancerAttributes2Error> {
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
        errorFactory: Operations.ModifyLoadBalancerAttributes2Error,
      },
      options,
    );
  }

  /**
   * Modify Target Group Attributes
   *
   * @remarks
   * Modifies the specified attributes of the specified target group.
   *
   * @returns Success
   *
   * @throws {@link Operations.ModifyTargetGroupAttributesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  modifyTargetGroupAttributes(
    request: Operations.ModifyTargetGroupAttributesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ModifyTargetGroupAttributesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyTargetGroupAttributes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionModifyTargetGroupAttributesRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ModifyTargetGroupAttributesError,
      },
      options,
    );
  }

  /**
   * Register Instances With Load Balancer
   *
   * @remarks
   * Adds the specified instances to the specified load balancer. The instance must be a running
   * instance in the same network as the load balancer (EC2-Classic or the same VPC). If you have
   * EC2-Classic instances and a load balancer in a VPC with ClassicLink enabled, you can link the
   * EC2-Classic instances to that VPC and then register the linked EC2-Classic instances with the
   * load balancer in the VPC. Note that RegisterInstanceWithLoadBalancer completes when the request
   * has been registered. Instance registration takes a little time to complete. To check the state
   * of the registered instances, use DescribeLoadBalancers or DescribeInstanceHealth. After the
   * instance is registered, it starts receiving traffic and requests from the load balancer. Any
   * instance that is not in one of the Availability Zones registered for the load balancer is moved
   * to the OutOfService state. If an Availability Zone is added to the load balancer later, any
   * instances registered with the load balancer move to the InService state. To deregister
   * instances from a load balancer, use DeregisterInstancesFromLoadBalancer. For more information,
   * see Register or De-Register EC2 Instances in the Classic Load Balancers Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.RegisterInstancesWithLoadBalancerError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  registerInstancesWithLoadBalancer(
    request: Operations.RegisterInstancesWithLoadBalancerRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.RegisterInstancesWithLoadBalancerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=RegisterInstancesWithLoadBalancer"),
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
              schema: actionRegisterInstancesWithLoadBalancerRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.RegisterInstancesWithLoadBalancerError,
      },
      options,
    );
  }

  /**
   * Set Ip Address Type
   *
   * @remarks
   * Sets the type of IP addresses used by the subnets of the specified load balancer.
   *
   * @returns Success
   *
   * @throws {@link Operations.SetIpAddressTypeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  setIpAddressType(
    request: Operations.SetIpAddressTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.SetIpAddressTypeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=SetIpAddressType"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionSetIpAddressTypeRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.SetIpAddressTypeError,
      },
      options,
    );
  }

  /**
   * Set Load Balancer Listener SSLCertificate
   *
   * @remarks
   * Sets the certificate that terminates the specified listener's SSL connections. The specified
   * certificate replaces any prior certificate that was used on the same load balancer and port.
   * For more information about updating your SSL certificate, see Replace the SSL Certificate for
   * Your Load Balancer in the Classic Load Balancers Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.SetLoadBalancerListenerSslCertificateError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  setLoadBalancerListenerSslCertificate(
    request: Operations.SetLoadBalancerListenerSslCertificateRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.SetLoadBalancerListenerSslCertificateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=SetLoadBalancerListenerSSLCertificate"),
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
              schema: actionSetLoadBalancerListenerSslCertificateRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.SetLoadBalancerListenerSslCertificateError,
      },
      options,
    );
  }

  /**
   * Set Load Balancer Policies Of Listener
   *
   * @remarks
   * Replaces the current set of policies for the specified load balancer port with the specified
   * set of policies. To enable back-end server authentication, use
   * SetLoadBalancerPoliciesForBackendServer. For more information about setting policies, see
   * Update the SSL Negotiation Configuration, Duration-Based Session Stickiness, and
   * Application-Controlled Session Stickiness in the Classic Load Balancers Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.SetLoadBalancerPoliciesOfListenerError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  setLoadBalancerPoliciesOfListener(
    request: Operations.SetLoadBalancerPoliciesOfListenerRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.SetLoadBalancerPoliciesOfListenerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=SetLoadBalancerPoliciesOfListener"),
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
              schema: actionSetLoadBalancerPoliciesOfListenerRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.SetLoadBalancerPoliciesOfListenerError,
      },
      options,
    );
  }

  /**
   * Set Rule Priorities
   *
   * @remarks
   * Sets the priorities of the specified rules. You can reorder the rules as long as there are no
   * priority conflicts in the new order. Any existing rules that you do not specify retain their
   * current priority.
   *
   * @returns Success
   *
   * @throws {@link Operations.SetRulePrioritiesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  setRulePriorities(
    request: Operations.SetRulePrioritiesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.SetRulePrioritiesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=SetRulePriorities"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionSetRulePrioritiesRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.SetRulePrioritiesError,
      },
      options,
    );
  }

  /**
   * Set Security Groups
   *
   * @remarks
   * Associates the specified security groups with the specified Application Load Balancer or
   * Network Load Balancer. The specified security groups override the previously associated
   * security groups. You can't perform this operation on a Network Load Balancer unless you
   * specified a security group for the load balancer when you created it. You can't associate a
   * security group with a Gateway Load Balancer.
   *
   * @returns Success
   *
   * @throws {@link Operations.SetSecurityGroupsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  setSecurityGroups(
    request: Operations.SetSecurityGroupsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.SetSecurityGroupsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=SetSecurityGroups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionSetSecurityGroupsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.SetSecurityGroupsError,
      },
      options,
    );
  }

  /**
   * Set Subnets
   *
   * @remarks
   * Enables the Availability Zones for the specified public subnets for the specified Application
   * Load Balancer, Network Load Balancer or Gateway Load Balancer. The specified subnets replace
   * the previously enabled subnets.
   *
   * @returns Success
   *
   * @throws {@link Operations.SetSubnetsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonElasticLoadBalancingError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  setSubnets(
    request: Operations.SetSubnetsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.SetSubnetsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=SetSubnets"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionSetSubnetsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.SetSubnetsError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type ApplySecurityGroupsToLoadBalancerRequest = {
    body2: ActionApplySecurityGroupsToLoadBalancerRequest;
  };

  export class ApplySecurityGroupsToLoadBalancerError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error409", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ApplySecurityGroupsToLoadBalancerError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
    ];
  }

  export type ConfigureHealthCheckRequest = {
    body2: ActionConfigureHealthCheckRequest;
  };

  export class ConfigureHealthCheckError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ConfigureHealthCheckError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type CreateAppCookieStickinessPolicyRequest = {
    body2: ActionCreateAppCookieStickinessPolicyRequest;
  };

  export class CreateAppCookieStickinessPolicyError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error409", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateAppCookieStickinessPolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
    ];
  }

  export type CreateLbCookieStickinessPolicyRequest = {
    body2: ActionCreateLbCookieStickinessPolicyRequest;
  };

  export class CreateLbCookieStickinessPolicyError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error409", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateLbCookieStickinessPolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
    ];
  }

  export type CreateLoadBalancerListenersRequest = {
    body2: ActionCreateLoadBalancerListenersRequest;
  };

  export class CreateLoadBalancerListenersError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error409", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateLoadBalancerListenersError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
    ];
  }

  export type DeleteLoadBalancerListenersRequest = {
    body2: ActionDeleteLoadBalancerListenersRequest;
  };

  export class DeleteLoadBalancerListenersError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteLoadBalancerListenersError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteSharedTrustStoreAssociationRequest = {
    body2: ActionDeleteSharedTrustStoreAssociationRequest;
  };

  export class DeleteSharedTrustStoreAssociationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteSharedTrustStoreAssociationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeregisterInstancesFromLoadBalancerRequest = {
    body2: ActionDeregisterInstancesFromLoadBalancerRequest;
  };

  export class DeregisterInstancesFromLoadBalancerError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeregisterInstancesFromLoadBalancerError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeAccountLimitsRequest = {
    body2: ActionDescribeAccountLimitsRequest;
  };

  export type DescribeCapacityReservationRequest = {
    body2: ActionDescribeCapacityReservationRequest;
  };

  export class DescribeCapacityReservationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeCapacityReservationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeInstanceHealthRequest = {
    body2: ActionDescribeInstanceHealthRequest;
  };

  export class DescribeInstanceHealthError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeInstanceHealthError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeListenerAttributesRequest = {
    body2: ActionDescribeListenerAttributesRequest;
  };

  export class DescribeListenerAttributesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeListenerAttributesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeLoadBalancerAttributesRequest = {
    body2: ActionDescribeLoadBalancerAttributesRequest;
  };

  export class DescribeLoadBalancerAttributesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeLoadBalancerAttributesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeLoadBalancerPolicyTypesRequest = {
    body2: ActionDescribeLoadBalancerPolicyTypesRequest;
  };

  export class DescribeLoadBalancerPolicyTypesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeLoadBalancerPolicyTypesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeSslPoliciesRequest = {
    body2: ActionDescribeSslPoliciesRequest;
  };

  export class DescribeSslPoliciesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeSslPoliciesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeTargetGroupAttributesRequest = {
    body2: ActionDescribeTargetGroupAttributesRequest;
  };

  export class DescribeTargetGroupAttributesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeTargetGroupAttributesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeTargetHealthRequest = {
    body2: ActionDescribeTargetHealthRequest;
  };

  export class DescribeTargetHealthError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeTargetHealthError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeTrustStoreAssociationsRequest = {
    body2: ActionDescribeTrustStoreAssociationsRequest;
  };

  export class DescribeTrustStoreAssociationsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeTrustStoreAssociationsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DisableAvailabilityZonesForLoadBalancerRequest = {
    body2: ActionDisableAvailabilityZonesForLoadBalancerRequest;
  };

  export class DisableAvailabilityZonesForLoadBalancerError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error409", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DisableAvailabilityZonesForLoadBalancerError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
    ];
  }

  export type EnableAvailabilityZonesForLoadBalancerRequest = {
    body2: ActionEnableAvailabilityZonesForLoadBalancerRequest;
  };

  export class EnableAvailabilityZonesForLoadBalancerError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<EnableAvailabilityZonesForLoadBalancerError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetResourcePolicyRequest = {
    body2: ActionGetResourcePolicyRequest;
  };

  export class GetResourcePolicyError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetResourcePolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetTrustStoreCaCertificatesBundleRequest = {
    body2: ActionGetTrustStoreCaCertificatesBundleRequest;
  };

  export class GetTrustStoreCaCertificatesBundleError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetTrustStoreCaCertificatesBundleError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetTrustStoreRevocationContentRequest = {
    body2: ActionGetTrustStoreRevocationContentRequest;
  };

  export class GetTrustStoreRevocationContentError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetTrustStoreRevocationContentError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ModifyCapacityReservationRequest = {
    body2: ActionModifyCapacityReservationRequest;
  };

  export class ModifyCapacityReservationError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ModifyCapacityReservationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ModifyIpPoolsRequest = {
    body2: ActionModifyIpPoolsRequest;
  };

  export class ModifyIpPoolsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ModifyIpPoolsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ModifyListenerAttributesRequest = {
    body2: ActionModifyListenerAttributesRequest;
  };

  export class ModifyListenerAttributesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ModifyListenerAttributesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ModifyLoadBalancerAttributes2Request = {
    body2: ActionModifyLoadBalancerAttributesRequest;
  };

  export class ModifyLoadBalancerAttributes2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ModifyLoadBalancerAttributes2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ModifyTargetGroupAttributesRequest = {
    body2: ActionModifyTargetGroupAttributesRequest;
  };

  export class ModifyTargetGroupAttributesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ModifyTargetGroupAttributesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type RegisterInstancesWithLoadBalancerRequest = {
    body2: ActionRegisterInstancesWithLoadBalancerRequest;
  };

  export class RegisterInstancesWithLoadBalancerError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RegisterInstancesWithLoadBalancerError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type SetIpAddressTypeRequest = {
    body2: ActionSetIpAddressTypeRequest;
  };

  export class SetIpAddressTypeError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<SetIpAddressTypeError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type SetLoadBalancerListenerSslCertificateRequest = {
    body2: ActionSetLoadBalancerListenerSslCertificateRequest;
  };

  export class SetLoadBalancerListenerSslCertificateError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error409", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<SetLoadBalancerListenerSslCertificateError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
    ];
  }

  export type SetLoadBalancerPoliciesOfListenerRequest = {
    body2: ActionSetLoadBalancerPoliciesOfListenerRequest;
  };

  export class SetLoadBalancerPoliciesOfListenerError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error409", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<SetLoadBalancerPoliciesOfListenerError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
    ];
  }

  export type SetRulePrioritiesRequest = {
    body2: ActionSetRulePrioritiesRequest;
  };

  export class SetRulePrioritiesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<SetRulePrioritiesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type SetSecurityGroupsRequest = {
    body2: ActionSetSecurityGroupsRequest;
  };

  export class SetSecurityGroupsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<SetSecurityGroupsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type SetSubnetsRequest = {
    body2: ActionSetSubnetsRequest;
  };

  export class SetSubnetsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<SetSubnetsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
