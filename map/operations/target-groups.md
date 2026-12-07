<!-- Generated file — do not edit; regenerated with the SDK. -->

# TargetGroups — operations

Accessor: `client.targetGroups` · Source: `src/resources/target-groups.ts` · 4 operations · Request and error types: namespace `TargetGroups`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-elastic-load-balancing`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createTargetGroup

- **Signature**: `createTargetGroup(request: TargetGroups.CreateTargetGroupRequest, options?: RequestOptions): ApiPromise<undefined, TargetGroups.CreateTargetGroupError>`
- **Wire**: `POST /?Action=CreateTargetGroup`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `TargetGroups.CreateTargetGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TargetGroups.CreateTargetGroupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateTargetGroupRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateTargetGroupRequest` | `actionCreateTargetGroupRequestSchema` | `src/models/action-create-target-group-request.ts` |

### deleteTargetGroup

- **Signature**: `deleteTargetGroup(request: TargetGroups.DeleteTargetGroupRequest, options?: RequestOptions): ApiPromise<undefined, TargetGroups.DeleteTargetGroupError>`
- **Wire**: `POST /?Action=DeleteTargetGroup`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `TargetGroups.DeleteTargetGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TargetGroups.DeleteTargetGroupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteTargetGroupRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteTargetGroupRequest` | `actionDeleteTargetGroupRequestSchema` | `src/models/action-delete-target-group-request.ts` |

### describeTargetGroups

- **Signature**: `describeTargetGroups(request: TargetGroups.DescribeTargetGroupsRequest, options?: RequestOptions): ApiPromise<undefined, TargetGroups.DescribeTargetGroupsError>`
- **Wire**: `POST /?Action=DescribeTargetGroups`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `TargetGroups.DescribeTargetGroupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TargetGroups.DescribeTargetGroupsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeTargetGroupsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeTargetGroupsRequest` | `actionDescribeTargetGroupsRequestSchema` | `src/models/action-describe-target-groups-request.ts` |

### modifyTargetGroup

- **Signature**: `modifyTargetGroup(request: TargetGroups.ModifyTargetGroupRequest, options?: RequestOptions): ApiPromise<undefined, TargetGroups.ModifyTargetGroupError>`
- **Wire**: `POST /?Action=ModifyTargetGroup`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `TargetGroups.ModifyTargetGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TargetGroups.ModifyTargetGroupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyTargetGroupRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyTargetGroupRequest` | `actionModifyTargetGroupRequestSchema` | `src/models/action-modify-target-group-request.ts` |

