<!-- Generated file — do not edit; regenerated with the SDK. -->

# TrustStoreApi — operations

Accessor: `client.trustStoreApi` · Source: `src/resources/trust-store-api.ts` · 4 operations · Request and error types: namespace `TrustStoreApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-elastic-load-balancing`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createTrustStore

- **Signature**: `createTrustStore(request: TrustStoreApi.CreateTrustStoreRequest, options?: RequestOptions): ApiPromise<undefined, TrustStoreApi.CreateTrustStoreError>`
- **Wire**: `POST /?Action=CreateTrustStore`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `TrustStoreApi.CreateTrustStoreError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TrustStoreApi.CreateTrustStoreRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateTrustStoreRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateTrustStoreRequest` | `actionCreateTrustStoreRequestSchema` | `src/models/action-create-trust-store-request.ts` |

### deleteTrustStore

- **Signature**: `deleteTrustStore(request: TrustStoreApi.DeleteTrustStoreRequest, options?: RequestOptions): ApiPromise<undefined, TrustStoreApi.DeleteTrustStoreError>`
- **Wire**: `POST /?Action=DeleteTrustStore`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `TrustStoreApi.DeleteTrustStoreError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TrustStoreApi.DeleteTrustStoreRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteTrustStoreRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteTrustStoreRequest` | `actionDeleteTrustStoreRequestSchema` | `src/models/action-delete-trust-store-request.ts` |

### describeTrustStores

- **Signature**: `describeTrustStores(request: TrustStoreApi.DescribeTrustStoresRequest, options?: RequestOptions): ApiPromise<undefined, TrustStoreApi.DescribeTrustStoresError>`
- **Wire**: `POST /?Action=DescribeTrustStores`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `TrustStoreApi.DescribeTrustStoresError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TrustStoreApi.DescribeTrustStoresRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeTrustStoresRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeTrustStoresRequest` | `actionDescribeTrustStoresRequestSchema` | `src/models/action-describe-trust-stores-request.ts` |

### modifyTrustStore

- **Signature**: `modifyTrustStore(request: TrustStoreApi.ModifyTrustStoreRequest, options?: RequestOptions): ApiPromise<undefined, TrustStoreApi.ModifyTrustStoreError>`
- **Wire**: `POST /?Action=ModifyTrustStore`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `TrustStoreApi.ModifyTrustStoreError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TrustStoreApi.ModifyTrustStoreRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyTrustStoreRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyTrustStoreRequest` | `actionModifyTrustStoreRequestSchema` | `src/models/action-modify-trust-store-request.ts` |

