<!-- Generated file — do not edit; regenerated with the SDK. -->

# ListenerCertificate — operations

Accessor: `client.listenerCertificate` · Source: `src/resources/listener-certificate.ts` · 3 operations · Request and error types: namespace `ListenerCertificate`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-elastic-load-balancing`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addListenerCertificates

- **Signature**: `addListenerCertificates(request: ListenerCertificate.AddListenerCertificatesRequest, options?: RequestOptions): ApiPromise<undefined, ListenerCertificate.AddListenerCertificatesError>`
- **Wire**: `POST /?Action=AddListenerCertificates`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `ListenerCertificate.AddListenerCertificatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ListenerCertificate.AddListenerCertificatesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAddListenerCertificatesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAddListenerCertificatesRequest` | `actionAddListenerCertificatesRequestSchema` | `src/models/action-add-listener-certificates-request.ts` |

### describeListenerCertificates

- **Signature**: `describeListenerCertificates(request: ListenerCertificate.DescribeListenerCertificatesRequest, options?: RequestOptions): ApiPromise<undefined, ListenerCertificate.DescribeListenerCertificatesError>`
- **Wire**: `POST /?Action=DescribeListenerCertificates`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `ListenerCertificate.DescribeListenerCertificatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ListenerCertificate.DescribeListenerCertificatesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeListenerCertificatesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeListenerCertificatesRequest` | `actionDescribeListenerCertificatesRequestSchema` | `src/models/action-describe-listener-certificates-request.ts` |

### removeListenerCertificates

- **Signature**: `removeListenerCertificates(request: ListenerCertificate.RemoveListenerCertificatesRequest, options?: RequestOptions): ApiPromise<undefined, ListenerCertificate.RemoveListenerCertificatesError>`
- **Wire**: `POST /?Action=RemoveListenerCertificates`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `ListenerCertificate.RemoveListenerCertificatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ListenerCertificate.RemoveListenerCertificatesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionRemoveListenerCertificatesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionRemoveListenerCertificatesRequest` | `actionRemoveListenerCertificatesRequestSchema` | `src/models/action-remove-listener-certificates-request.ts` |

