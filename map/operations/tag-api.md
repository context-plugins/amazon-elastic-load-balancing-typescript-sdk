<!-- Generated file — do not edit; regenerated with the SDK. -->

# TagApi — operations

Accessor: `client.tagApi` · Source: `src/resources/tag-api.ts` · 3 operations · Request and error types: namespace `TagApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-elastic-load-balancing`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addTags

- **Signature**: `addTags(request: TagApi.AddTagsRequest, options?: RequestOptions): ApiPromise<undefined, TagApi.AddTagsError>`
- **Wire**: `POST /?Action=AddTags`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `TagApi.AddTagsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TagApi.AddTagsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionAddTagsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionAddTagsRequest` | `actionAddTagsRequestSchema` | `src/models/action-add-tags-request.ts` |

### describeTags

- **Signature**: `describeTags(request: TagApi.DescribeTagsRequest, options?: RequestOptions): ApiPromise<undefined, TagApi.DescribeTagsError>`
- **Wire**: `POST /?Action=DescribeTags`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `TagApi.DescribeTagsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TagApi.DescribeTagsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeTagsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeTagsRequest` | `actionDescribeTagsRequestSchema` | `src/models/action-describe-tags-request.ts` |

### removeTags

- **Signature**: `removeTags(request: TagApi.RemoveTagsRequest, options?: RequestOptions): ApiPromise<undefined, TagApi.RemoveTagsError>`
- **Wire**: `POST /?Action=RemoveTags`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `TagApi.RemoveTagsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TagApi.RemoveTagsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionRemoveTagsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionRemoveTagsRequest` | `actionRemoveTagsRequestSchema` | `src/models/action-remove-tags-request.ts` |

