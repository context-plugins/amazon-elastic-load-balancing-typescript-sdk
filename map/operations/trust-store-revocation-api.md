<!-- Generated file — do not edit; regenerated with the SDK. -->

# TrustStoreRevocationApi — operations

Accessor: `client.trustStoreRevocationApi` · Source: `src/resources/trust-store-revocation-api.ts` · 3 operations · Request and error types: namespace `TrustStoreRevocationApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-elastic-load-balancing`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addTrustStoreRevocations

- **Signature**: `addTrustStoreRevocations(request: TrustStoreRevocationApi.AddTrustStoreRevocationsRequest, options?: RequestOptions): ApiPromise<undefined, TrustStoreRevocationApi.AddTrustStoreRevocationsError>`
- **Wire**: `POST /?Action=AddTrustStoreRevocations`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `TrustStoreRevocationApi.AddTrustStoreRevocationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TrustStoreRevocationApi.AddTrustStoreRevocationsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAddTrustStoreRevocationsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAddTrustStoreRevocationsRequest` | `actionAddTrustStoreRevocationsRequestSchema` | `src/models/action-add-trust-store-revocations-request.ts` |

### describeTrustStoreRevocations

- **Signature**: `describeTrustStoreRevocations(request: TrustStoreRevocationApi.DescribeTrustStoreRevocationsRequest, options?: RequestOptions): ApiPromise<undefined, TrustStoreRevocationApi.DescribeTrustStoreRevocationsError>`
- **Wire**: `POST /?Action=DescribeTrustStoreRevocations`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `TrustStoreRevocationApi.DescribeTrustStoreRevocationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TrustStoreRevocationApi.DescribeTrustStoreRevocationsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeTrustStoreRevocationsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeTrustStoreRevocationsRequest` | `actionDescribeTrustStoreRevocationsRequestSchema` | `src/models/action-describe-trust-store-revocations-request.ts` |

### removeTrustStoreRevocations

- **Signature**: `removeTrustStoreRevocations(request: TrustStoreRevocationApi.RemoveTrustStoreRevocationsRequest, options?: RequestOptions): ApiPromise<undefined, TrustStoreRevocationApi.RemoveTrustStoreRevocationsError>`
- **Wire**: `POST /?Action=RemoveTrustStoreRevocations`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `TrustStoreRevocationApi.RemoveTrustStoreRevocationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TrustStoreRevocationApi.RemoveTrustStoreRevocationsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionRemoveTrustStoreRevocationsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionRemoveTrustStoreRevocationsRequest` | `actionRemoveTrustStoreRevocationsRequestSchema` | `src/models/action-remove-trust-store-revocations-request.ts` |

