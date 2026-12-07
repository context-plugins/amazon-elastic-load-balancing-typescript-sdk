<!-- Generated file — do not edit; regenerated with the SDK. -->

# LoadBalancers — operations

Accessor: `client.loadBalancers` · Source: `src/resources/load-balancers.ts` · 6 operations · Request and error types: namespace `LoadBalancers`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-elastic-load-balancing`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### attachLoadBalancerToSubnets

- **Signature**: `attachLoadBalancerToSubnets(request: LoadBalancers.AttachLoadBalancerToSubnetsRequest, options?: RequestOptions): ApiPromise<undefined, LoadBalancers.AttachLoadBalancerToSubnetsError>`
- **Wire**: `POST /?Action=AttachLoadBalancerToSubnets`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `LoadBalancers.AttachLoadBalancerToSubnetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error409"` [409] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LoadBalancers.AttachLoadBalancerToSubnetsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAttachLoadBalancerToSubnetsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAttachLoadBalancerToSubnetsRequest` | `actionAttachLoadBalancerToSubnetsRequestSchema` | `src/models/action-attach-load-balancer-to-subnets-request.ts` |

### createLoadBalancer

- **Signature**: `createLoadBalancer(request: LoadBalancers.CreateLoadBalancerRequest, options?: RequestOptions): ApiPromise<undefined, LoadBalancers.CreateLoadBalancerError>`
- **Wire**: `POST /?Action=CreateLoadBalancer`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `LoadBalancers.CreateLoadBalancerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LoadBalancers.CreateLoadBalancerRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateLoadBalancerRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateLoadBalancerRequest` | `actionCreateLoadBalancerRequestSchema` | `src/models/action-create-load-balancer-request.ts` |

### deleteLoadBalancer

- **Signature**: `deleteLoadBalancer(request: LoadBalancers.DeleteLoadBalancerRequest, options?: RequestOptions): ApiPromise<undefined, LoadBalancers.DeleteLoadBalancerError>`
- **Wire**: `POST /?Action=DeleteLoadBalancer`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `LoadBalancers.DeleteLoadBalancerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LoadBalancers.DeleteLoadBalancerRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteLoadBalancerRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteLoadBalancerRequest` | `actionDeleteLoadBalancerRequestSchema` | `src/models/action-delete-load-balancer-request.ts` |

### describeLoadBalancers

- **Signature**: `describeLoadBalancers(request: LoadBalancers.DescribeLoadBalancersRequest, options?: RequestOptions): ApiPromise<undefined, LoadBalancers.DescribeLoadBalancersError>`
- **Wire**: `POST /?Action=DescribeLoadBalancers`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `LoadBalancers.DescribeLoadBalancersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LoadBalancers.DescribeLoadBalancersRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeLoadBalancersRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeLoadBalancersRequest` | `actionDescribeLoadBalancersRequestSchema` | `src/models/action-describe-load-balancers-request.ts` |

### detachLoadBalancerFromSubnets

- **Signature**: `detachLoadBalancerFromSubnets(request: LoadBalancers.DetachLoadBalancerFromSubnetsRequest, options?: RequestOptions): ApiPromise<undefined, LoadBalancers.DetachLoadBalancerFromSubnetsError>`
- **Wire**: `POST /?Action=DetachLoadBalancerFromSubnets`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `LoadBalancers.DetachLoadBalancerFromSubnetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error409"` [409] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LoadBalancers.DetachLoadBalancerFromSubnetsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDetachLoadBalancerFromSubnetsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDetachLoadBalancerFromSubnetsRequest` | `actionDetachLoadBalancerFromSubnetsRequestSchema` | `src/models/action-detach-load-balancer-from-subnets-request.ts` |

### modifyLoadBalancerAttributes

- **Signature**: `modifyLoadBalancerAttributes(request: LoadBalancers.ModifyLoadBalancerAttributesRequest, options?: RequestOptions): ApiPromise<undefined, LoadBalancers.ModifyLoadBalancerAttributesError>`
- **Wire**: `POST /?Action=ModifyLoadBalancerAttributes`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `LoadBalancers.ModifyLoadBalancerAttributesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LoadBalancers.ModifyLoadBalancerAttributesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyLoadBalancerAttributesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyLoadBalancerAttributesRequest` | `actionModifyLoadBalancerAttributesRequestSchema` | `src/models/action-modify-load-balancer-attributes-request.ts` |

