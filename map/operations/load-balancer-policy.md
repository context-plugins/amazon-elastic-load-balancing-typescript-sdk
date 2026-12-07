<!-- Generated file — do not edit; regenerated with the SDK. -->

# LoadBalancerPolicy — operations

Accessor: `client.loadBalancerPolicy` · Source: `src/resources/load-balancer-policy.ts` · 4 operations · Request and error types: namespace `LoadBalancerPolicy`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-elastic-load-balancing`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createLoadBalancerPolicy

- **Signature**: `createLoadBalancerPolicy(request: LoadBalancerPolicy.CreateLoadBalancerPolicyRequest, options?: RequestOptions): ApiPromise<undefined, LoadBalancerPolicy.CreateLoadBalancerPolicyError>`
- **Wire**: `POST /?Action=CreateLoadBalancerPolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `LoadBalancerPolicy.CreateLoadBalancerPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error409"` [409] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LoadBalancerPolicy.CreateLoadBalancerPolicyRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateLoadBalancerPolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateLoadBalancerPolicyRequest` | `actionCreateLoadBalancerPolicyRequestSchema` | `src/models/action-create-load-balancer-policy-request.ts` |

### deleteLoadBalancerPolicy

- **Signature**: `deleteLoadBalancerPolicy(request: LoadBalancerPolicy.DeleteLoadBalancerPolicyRequest, options?: RequestOptions): ApiPromise<undefined, LoadBalancerPolicy.DeleteLoadBalancerPolicyError>`
- **Wire**: `POST /?Action=DeleteLoadBalancerPolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `LoadBalancerPolicy.DeleteLoadBalancerPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error409"` [409] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LoadBalancerPolicy.DeleteLoadBalancerPolicyRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteLoadBalancerPolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteLoadBalancerPolicyRequest` | `actionDeleteLoadBalancerPolicyRequestSchema` | `src/models/action-delete-load-balancer-policy-request.ts` |

### describeLoadBalancerPolicies

- **Signature**: `describeLoadBalancerPolicies(request: LoadBalancerPolicy.DescribeLoadBalancerPoliciesRequest, options?: RequestOptions): ApiPromise<undefined, LoadBalancerPolicy.DescribeLoadBalancerPoliciesError>`
- **Wire**: `POST /?Action=DescribeLoadBalancerPolicies`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `LoadBalancerPolicy.DescribeLoadBalancerPoliciesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LoadBalancerPolicy.DescribeLoadBalancerPoliciesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeLoadBalancerPoliciesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeLoadBalancerPoliciesRequest` | `actionDescribeLoadBalancerPoliciesRequestSchema` | `src/models/action-describe-load-balancer-policies-request.ts` |

### setLoadBalancerPoliciesForBackendServer

- **Signature**: `setLoadBalancerPoliciesForBackendServer(request: LoadBalancerPolicy.SetLoadBalancerPoliciesForBackendServerRequest, options?: RequestOptions): ApiPromise<undefined, LoadBalancerPolicy.SetLoadBalancerPoliciesForBackendServerError>`
- **Wire**: `POST /?Action=SetLoadBalancerPoliciesForBackendServer`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `LoadBalancerPolicy.SetLoadBalancerPoliciesForBackendServerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error409"` [409] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LoadBalancerPolicy.SetLoadBalancerPoliciesForBackendServerRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionSetLoadBalancerPoliciesForBackendServerRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionSetLoadBalancerPoliciesForBackendServerRequest` | `actionSetLoadBalancerPoliciesForBackendServerRequestSchema` | `src/models/action-set-load-balancer-policies-for-backend-server-request.ts` |

