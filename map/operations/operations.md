<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 35 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-elastic-load-balancing`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### applySecurityGroupsToLoadBalancer

- **Signature**: `applySecurityGroupsToLoadBalancer(request: Operations.ApplySecurityGroupsToLoadBalancerRequest, options?: RequestOptions): ApiPromise<undefined, Operations.ApplySecurityGroupsToLoadBalancerError>`
- **Wire**: `POST /?Action=ApplySecurityGroupsToLoadBalancer`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `Operations.ApplySecurityGroupsToLoadBalancerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error409"` [409] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ApplySecurityGroupsToLoadBalancerRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionApplySecurityGroupsToLoadBalancerRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionApplySecurityGroupsToLoadBalancerRequest` | `actionApplySecurityGroupsToLoadBalancerRequestSchema` | `src/models/action-apply-security-groups-to-load-balancer-request.ts` |

### configureHealthCheck

- **Signature**: `configureHealthCheck(request: Operations.ConfigureHealthCheckRequest, options?: RequestOptions): ApiPromise<undefined, Operations.ConfigureHealthCheckError>`
- **Wire**: `POST /?Action=ConfigureHealthCheck`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `Operations.ConfigureHealthCheckError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ConfigureHealthCheckRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionConfigureHealthCheckRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionConfigureHealthCheckRequest` | `actionConfigureHealthCheckRequestSchema` | `src/models/action-configure-health-check-request.ts` |

### createAppCookieStickinessPolicy

- **Signature**: `createAppCookieStickinessPolicy(request: Operations.CreateAppCookieStickinessPolicyRequest, options?: RequestOptions): ApiPromise<undefined, Operations.CreateAppCookieStickinessPolicyError>`
- **Wire**: `POST /?Action=CreateAppCookieStickinessPolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `Operations.CreateAppCookieStickinessPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error409"` [409] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateAppCookieStickinessPolicyRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateAppCookieStickinessPolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateAppCookieStickinessPolicyRequest` | `actionCreateAppCookieStickinessPolicyRequestSchema` | `src/models/action-create-app-cookie-stickiness-policy-request.ts` |

### createLbCookieStickinessPolicy

- **Signature**: `createLbCookieStickinessPolicy(request: Operations.CreateLbCookieStickinessPolicyRequest, options?: RequestOptions): ApiPromise<undefined, Operations.CreateLbCookieStickinessPolicyError>`
- **Wire**: `POST /?Action=CreateLBCookieStickinessPolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `Operations.CreateLbCookieStickinessPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error409"` [409] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateLbCookieStickinessPolicyRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateLbCookieStickinessPolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateLbCookieStickinessPolicyRequest` | `actionCreateLbCookieStickinessPolicyRequestSchema` | `src/models/action-create-lb-cookie-stickiness-policy-request.ts` |

### createLoadBalancerListeners

- **Signature**: `createLoadBalancerListeners(request: Operations.CreateLoadBalancerListenersRequest, options?: RequestOptions): ApiPromise<undefined, Operations.CreateLoadBalancerListenersError>`
- **Wire**: `POST /?Action=CreateLoadBalancerListeners`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `Operations.CreateLoadBalancerListenersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error409"` [409] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateLoadBalancerListenersRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateLoadBalancerListenersRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateLoadBalancerListenersRequest` | `actionCreateLoadBalancerListenersRequestSchema` | `src/models/action-create-load-balancer-listeners-request.ts` |

### deleteLoadBalancerListeners

- **Signature**: `deleteLoadBalancerListeners(request: Operations.DeleteLoadBalancerListenersRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DeleteLoadBalancerListenersError>`
- **Wire**: `POST /?Action=DeleteLoadBalancerListeners`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `Operations.DeleteLoadBalancerListenersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteLoadBalancerListenersRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteLoadBalancerListenersRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteLoadBalancerListenersRequest` | `actionDeleteLoadBalancerListenersRequestSchema` | `src/models/action-delete-load-balancer-listeners-request.ts` |

### deleteSharedTrustStoreAssociation

- **Signature**: `deleteSharedTrustStoreAssociation(request: Operations.DeleteSharedTrustStoreAssociationRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DeleteSharedTrustStoreAssociationError>`
- **Wire**: `POST /?Action=DeleteSharedTrustStoreAssociation`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `Operations.DeleteSharedTrustStoreAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteSharedTrustStoreAssociationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteSharedTrustStoreAssociationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteSharedTrustStoreAssociationRequest` | `actionDeleteSharedTrustStoreAssociationRequestSchema` | `src/models/action-delete-shared-trust-store-association-request.ts` |

### deregisterInstancesFromLoadBalancer

- **Signature**: `deregisterInstancesFromLoadBalancer(request: Operations.DeregisterInstancesFromLoadBalancerRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DeregisterInstancesFromLoadBalancerError>`
- **Wire**: `POST /?Action=DeregisterInstancesFromLoadBalancer`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `Operations.DeregisterInstancesFromLoadBalancerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeregisterInstancesFromLoadBalancerRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeregisterInstancesFromLoadBalancerRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeregisterInstancesFromLoadBalancerRequest` | `actionDeregisterInstancesFromLoadBalancerRequestSchema` | `src/models/action-deregister-instances-from-load-balancer-request.ts` |

### describeAccountLimits

- **Signature**: `describeAccountLimits(request: Operations.DescribeAccountLimitsRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeAccountLimits`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeAccountLimitsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeAccountLimitsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeAccountLimitsRequest` | `actionDescribeAccountLimitsRequestSchema` | `src/models/action-describe-account-limits-request.ts` |

### describeCapacityReservation

- **Signature**: `describeCapacityReservation(request: Operations.DescribeCapacityReservationRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeCapacityReservationError>`
- **Wire**: `POST /?Action=DescribeCapacityReservation`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `Operations.DescribeCapacityReservationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeCapacityReservationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeCapacityReservationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeCapacityReservationRequest` | `actionDescribeCapacityReservationRequestSchema` | `src/models/action-describe-capacity-reservation-request.ts` |

### describeInstanceHealth

- **Signature**: `describeInstanceHealth(request: Operations.DescribeInstanceHealthRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeInstanceHealthError>`
- **Wire**: `POST /?Action=DescribeInstanceHealth`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `Operations.DescribeInstanceHealthError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeInstanceHealthRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeInstanceHealthRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeInstanceHealthRequest` | `actionDescribeInstanceHealthRequestSchema` | `src/models/action-describe-instance-health-request.ts` |

### describeListenerAttributes

- **Signature**: `describeListenerAttributes(request: Operations.DescribeListenerAttributesRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeListenerAttributesError>`
- **Wire**: `POST /?Action=DescribeListenerAttributes`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `Operations.DescribeListenerAttributesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeListenerAttributesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeListenerAttributesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeListenerAttributesRequest` | `actionDescribeListenerAttributesRequestSchema` | `src/models/action-describe-listener-attributes-request.ts` |

### describeLoadBalancerAttributes

- **Signature**: `describeLoadBalancerAttributes(request: Operations.DescribeLoadBalancerAttributesRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeLoadBalancerAttributesError>`
- **Wire**: `POST /?Action=DescribeLoadBalancerAttributes`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `Operations.DescribeLoadBalancerAttributesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeLoadBalancerAttributesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeLoadBalancerAttributesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeLoadBalancerAttributesRequest` | `actionDescribeLoadBalancerAttributesRequestSchema` | `src/models/action-describe-load-balancer-attributes-request.ts` |

### describeLoadBalancerPolicyTypes

- **Signature**: `describeLoadBalancerPolicyTypes(request: Operations.DescribeLoadBalancerPolicyTypesRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeLoadBalancerPolicyTypesError>`
- **Wire**: `POST /?Action=DescribeLoadBalancerPolicyTypes`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `Operations.DescribeLoadBalancerPolicyTypesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeLoadBalancerPolicyTypesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeLoadBalancerPolicyTypesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeLoadBalancerPolicyTypesRequest` | `actionDescribeLoadBalancerPolicyTypesRequestSchema` | `src/models/action-describe-load-balancer-policy-types-request.ts` |

### describeSslPolicies

- **Signature**: `describeSslPolicies(request: Operations.DescribeSslPoliciesRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeSslPoliciesError>`
- **Wire**: `POST /?Action=DescribeSSLPolicies`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `Operations.DescribeSslPoliciesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeSslPoliciesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeSslPoliciesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeSslPoliciesRequest` | `actionDescribeSslPoliciesRequestSchema` | `src/models/action-describe-ssl-policies-request.ts` |

### describeTargetGroupAttributes

- **Signature**: `describeTargetGroupAttributes(request: Operations.DescribeTargetGroupAttributesRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeTargetGroupAttributesError>`
- **Wire**: `POST /?Action=DescribeTargetGroupAttributes`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `Operations.DescribeTargetGroupAttributesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeTargetGroupAttributesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeTargetGroupAttributesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeTargetGroupAttributesRequest` | `actionDescribeTargetGroupAttributesRequestSchema` | `src/models/action-describe-target-group-attributes-request.ts` |

### describeTargetHealth

- **Signature**: `describeTargetHealth(request: Operations.DescribeTargetHealthRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeTargetHealthError>`
- **Wire**: `POST /?Action=DescribeTargetHealth`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `Operations.DescribeTargetHealthError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeTargetHealthRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeTargetHealthRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeTargetHealthRequest` | `actionDescribeTargetHealthRequestSchema` | `src/models/action-describe-target-health-request.ts` |

### describeTrustStoreAssociations

- **Signature**: `describeTrustStoreAssociations(request: Operations.DescribeTrustStoreAssociationsRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeTrustStoreAssociationsError>`
- **Wire**: `POST /?Action=DescribeTrustStoreAssociations`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `Operations.DescribeTrustStoreAssociationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeTrustStoreAssociationsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeTrustStoreAssociationsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeTrustStoreAssociationsRequest` | `actionDescribeTrustStoreAssociationsRequestSchema` | `src/models/action-describe-trust-store-associations-request.ts` |

### disableAvailabilityZonesForLoadBalancer

- **Signature**: `disableAvailabilityZonesForLoadBalancer(request: Operations.DisableAvailabilityZonesForLoadBalancerRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DisableAvailabilityZonesForLoadBalancerError>`
- **Wire**: `POST /?Action=DisableAvailabilityZonesForLoadBalancer`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `Operations.DisableAvailabilityZonesForLoadBalancerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error409"` [409] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DisableAvailabilityZonesForLoadBalancerRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDisableAvailabilityZonesForLoadBalancerRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDisableAvailabilityZonesForLoadBalancerRequest` | `actionDisableAvailabilityZonesForLoadBalancerRequestSchema` | `src/models/action-disable-availability-zones-for-load-balancer-request.ts` |

### enableAvailabilityZonesForLoadBalancer

- **Signature**: `enableAvailabilityZonesForLoadBalancer(request: Operations.EnableAvailabilityZonesForLoadBalancerRequest, options?: RequestOptions): ApiPromise<undefined, Operations.EnableAvailabilityZonesForLoadBalancerError>`
- **Wire**: `POST /?Action=EnableAvailabilityZonesForLoadBalancer`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `Operations.EnableAvailabilityZonesForLoadBalancerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.EnableAvailabilityZonesForLoadBalancerRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionEnableAvailabilityZonesForLoadBalancerRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionEnableAvailabilityZonesForLoadBalancerRequest` | `actionEnableAvailabilityZonesForLoadBalancerRequestSchema` | `src/models/action-enable-availability-zones-for-load-balancer-request.ts` |

### getResourcePolicy

- **Signature**: `getResourcePolicy(request: Operations.GetResourcePolicyRequest, options?: RequestOptions): ApiPromise<undefined, Operations.GetResourcePolicyError>`
- **Wire**: `POST /?Action=GetResourcePolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `Operations.GetResourcePolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetResourcePolicyRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetResourcePolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetResourcePolicyRequest` | `actionGetResourcePolicyRequestSchema` | `src/models/action-get-resource-policy-request.ts` |

### getTrustStoreCaCertificatesBundle

- **Signature**: `getTrustStoreCaCertificatesBundle(request: Operations.GetTrustStoreCaCertificatesBundleRequest, options?: RequestOptions): ApiPromise<undefined, Operations.GetTrustStoreCaCertificatesBundleError>`
- **Wire**: `POST /?Action=GetTrustStoreCaCertificatesBundle`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `Operations.GetTrustStoreCaCertificatesBundleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetTrustStoreCaCertificatesBundleRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetTrustStoreCaCertificatesBundleRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetTrustStoreCaCertificatesBundleRequest` | `actionGetTrustStoreCaCertificatesBundleRequestSchema` | `src/models/action-get-trust-store-ca-certificates-bundle-request.ts` |

### getTrustStoreRevocationContent

- **Signature**: `getTrustStoreRevocationContent(request: Operations.GetTrustStoreRevocationContentRequest, options?: RequestOptions): ApiPromise<undefined, Operations.GetTrustStoreRevocationContentError>`
- **Wire**: `POST /?Action=GetTrustStoreRevocationContent`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `Operations.GetTrustStoreRevocationContentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetTrustStoreRevocationContentRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetTrustStoreRevocationContentRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetTrustStoreRevocationContentRequest` | `actionGetTrustStoreRevocationContentRequestSchema` | `src/models/action-get-trust-store-revocation-content-request.ts` |

### modifyCapacityReservation

- **Signature**: `modifyCapacityReservation(request: Operations.ModifyCapacityReservationRequest, options?: RequestOptions): ApiPromise<undefined, Operations.ModifyCapacityReservationError>`
- **Wire**: `POST /?Action=ModifyCapacityReservation`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `Operations.ModifyCapacityReservationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ModifyCapacityReservationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyCapacityReservationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyCapacityReservationRequest` | `actionModifyCapacityReservationRequestSchema` | `src/models/action-modify-capacity-reservation-request.ts` |

### modifyIpPools

- **Signature**: `modifyIpPools(request: Operations.ModifyIpPoolsRequest, options?: RequestOptions): ApiPromise<undefined, Operations.ModifyIpPoolsError>`
- **Wire**: `POST /?Action=ModifyIpPools`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `Operations.ModifyIpPoolsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ModifyIpPoolsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyIpPoolsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyIpPoolsRequest` | `actionModifyIpPoolsRequestSchema` | `src/models/action-modify-ip-pools-request.ts` |

### modifyListenerAttributes

- **Signature**: `modifyListenerAttributes(request: Operations.ModifyListenerAttributesRequest, options?: RequestOptions): ApiPromise<undefined, Operations.ModifyListenerAttributesError>`
- **Wire**: `POST /?Action=ModifyListenerAttributes`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `Operations.ModifyListenerAttributesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ModifyListenerAttributesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyListenerAttributesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyListenerAttributesRequest` | `actionModifyListenerAttributesRequestSchema` | `src/models/action-modify-listener-attributes-request.ts` |

### modifyLoadBalancerAttributes2

- **Signature**: `modifyLoadBalancerAttributes2(request: Operations.ModifyLoadBalancerAttributes2Request, options?: RequestOptions): ApiPromise<undefined, Operations.ModifyLoadBalancerAttributes2Error>`
- **Wire**: `POST /?Action=ModifyLoadBalancerAttributes`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `Operations.ModifyLoadBalancerAttributes2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ModifyLoadBalancerAttributes2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyLoadBalancerAttributesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyLoadBalancerAttributesRequest` | `actionModifyLoadBalancerAttributesRequestSchema` | `src/models/action-modify-load-balancer-attributes-request.ts` |

### modifyTargetGroupAttributes

- **Signature**: `modifyTargetGroupAttributes(request: Operations.ModifyTargetGroupAttributesRequest, options?: RequestOptions): ApiPromise<undefined, Operations.ModifyTargetGroupAttributesError>`
- **Wire**: `POST /?Action=ModifyTargetGroupAttributes`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `Operations.ModifyTargetGroupAttributesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ModifyTargetGroupAttributesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyTargetGroupAttributesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyTargetGroupAttributesRequest` | `actionModifyTargetGroupAttributesRequestSchema` | `src/models/action-modify-target-group-attributes-request.ts` |

### registerInstancesWithLoadBalancer

- **Signature**: `registerInstancesWithLoadBalancer(request: Operations.RegisterInstancesWithLoadBalancerRequest, options?: RequestOptions): ApiPromise<undefined, Operations.RegisterInstancesWithLoadBalancerError>`
- **Wire**: `POST /?Action=RegisterInstancesWithLoadBalancer`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `Operations.RegisterInstancesWithLoadBalancerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RegisterInstancesWithLoadBalancerRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionRegisterInstancesWithLoadBalancerRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionRegisterInstancesWithLoadBalancerRequest` | `actionRegisterInstancesWithLoadBalancerRequestSchema` | `src/models/action-register-instances-with-load-balancer-request.ts` |

### setIpAddressType

- **Signature**: `setIpAddressType(request: Operations.SetIpAddressTypeRequest, options?: RequestOptions): ApiPromise<undefined, Operations.SetIpAddressTypeError>`
- **Wire**: `POST /?Action=SetIpAddressType`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `Operations.SetIpAddressTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SetIpAddressTypeRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionSetIpAddressTypeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionSetIpAddressTypeRequest` | `actionSetIpAddressTypeRequestSchema` | `src/models/action-set-ip-address-type-request.ts` |

### setLoadBalancerListenerSslCertificate

- **Signature**: `setLoadBalancerListenerSslCertificate(request: Operations.SetLoadBalancerListenerSslCertificateRequest, options?: RequestOptions): ApiPromise<undefined, Operations.SetLoadBalancerListenerSslCertificateError>`
- **Wire**: `POST /?Action=SetLoadBalancerListenerSSLCertificate`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `Operations.SetLoadBalancerListenerSslCertificateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error409"` [409] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SetLoadBalancerListenerSslCertificateRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionSetLoadBalancerListenerSslCertificateRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionSetLoadBalancerListenerSslCertificateRequest` | `actionSetLoadBalancerListenerSslCertificateRequestSchema` | `src/models/action-set-load-balancer-listener-ssl-certificate-request.ts` |

### setLoadBalancerPoliciesOfListener

- **Signature**: `setLoadBalancerPoliciesOfListener(request: Operations.SetLoadBalancerPoliciesOfListenerRequest, options?: RequestOptions): ApiPromise<undefined, Operations.SetLoadBalancerPoliciesOfListenerError>`
- **Wire**: `POST /?Action=SetLoadBalancerPoliciesOfListener`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `Operations.SetLoadBalancerPoliciesOfListenerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error409"` [409] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SetLoadBalancerPoliciesOfListenerRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionSetLoadBalancerPoliciesOfListenerRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionSetLoadBalancerPoliciesOfListenerRequest` | `actionSetLoadBalancerPoliciesOfListenerRequestSchema` | `src/models/action-set-load-balancer-policies-of-listener-request.ts` |

### setRulePriorities

- **Signature**: `setRulePriorities(request: Operations.SetRulePrioritiesRequest, options?: RequestOptions): ApiPromise<undefined, Operations.SetRulePrioritiesError>`
- **Wire**: `POST /?Action=SetRulePriorities`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `Operations.SetRulePrioritiesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SetRulePrioritiesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionSetRulePrioritiesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionSetRulePrioritiesRequest` | `actionSetRulePrioritiesRequestSchema` | `src/models/action-set-rule-priorities-request.ts` |

### setSecurityGroups

- **Signature**: `setSecurityGroups(request: Operations.SetSecurityGroupsRequest, options?: RequestOptions): ApiPromise<undefined, Operations.SetSecurityGroupsError>`
- **Wire**: `POST /?Action=SetSecurityGroups`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `Operations.SetSecurityGroupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SetSecurityGroupsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionSetSecurityGroupsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionSetSecurityGroupsRequest` | `actionSetSecurityGroupsRequestSchema` | `src/models/action-set-security-groups-request.ts` |

### setSubnets

- **Signature**: `setSubnets(request: Operations.SetSubnetsRequest, options?: RequestOptions): ApiPromise<undefined, Operations.SetSubnetsError>`
- **Wire**: `POST /?Action=SetSubnets`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `Operations.SetSubnetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SetSubnetsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionSetSubnetsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionSetSubnetsRequest` | `actionSetSubnetsRequestSchema` | `src/models/action-set-subnets-request.ts` |

