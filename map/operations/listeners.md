<!-- Generated file — do not edit; regenerated with the SDK. -->

# Listeners — operations

Accessor: `client.listeners` · Source: `src/resources/listeners.ts` · 4 operations · Request and error types: namespace `Listeners`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-elastic-load-balancing`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createListener

- **Signature**: `createListener(request: Listeners.CreateListenerRequest, options?: RequestOptions): ApiPromise<undefined, Listeners.CreateListenerError>`
- **Wire**: `POST /?Action=CreateListener`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `Listeners.CreateListenerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Listeners.CreateListenerRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateListenerRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateListenerRequest` | `actionCreateListenerRequestSchema` | `src/models/action-create-listener-request.ts` |

### deleteListener

- **Signature**: `deleteListener(request: Listeners.DeleteListenerRequest, options?: RequestOptions): ApiPromise<undefined, Listeners.DeleteListenerError>`
- **Wire**: `POST /?Action=DeleteListener`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `Listeners.DeleteListenerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Listeners.DeleteListenerRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteListenerRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteListenerRequest` | `actionDeleteListenerRequestSchema` | `src/models/action-delete-listener-request.ts` |

### describeListeners

- **Signature**: `describeListeners(request: Listeners.DescribeListenersRequest, options?: RequestOptions): ApiPromise<undefined, Listeners.DescribeListenersError>`
- **Wire**: `POST /?Action=DescribeListeners`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `Listeners.DescribeListenersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Listeners.DescribeListenersRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeListenersRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeListenersRequest` | `actionDescribeListenersRequestSchema` | `src/models/action-describe-listeners-request.ts` |

### modifyListener

- **Signature**: `modifyListener(request: Listeners.ModifyListenerRequest, options?: RequestOptions): ApiPromise<undefined, Listeners.ModifyListenerError>`
- **Wire**: `POST /?Action=ModifyListener`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `Listeners.ModifyListenerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Listeners.ModifyListenerRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyListenerRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyListenerRequest` | `actionModifyListenerRequestSchema` | `src/models/action-modify-listener-request.ts` |

