<!-- Generated file — do not edit; regenerated with the SDK. -->

# Targets — operations

Accessor: `client.targets` · Source: `src/resources/targets.ts` · 3 operations · Request and error types: namespace `Targets`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-elastic-load-balancing`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deregisterTargets

- **Signature**: `deregisterTargets(request: Targets.DeregisterTargetsRequest, options?: RequestOptions): ApiPromise<undefined, Targets.DeregisterTargetsError>`
- **Wire**: `POST /?Action=DeregisterTargets`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `Targets.DeregisterTargetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Targets.DeregisterTargetsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeregisterTargetsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeregisterTargetsRequest` | `actionDeregisterTargetsRequestSchema` | `src/models/action-deregister-targets-request.ts` |

### describeTargetHealth2

- **Signature**: `describeTargetHealth2(request: Targets.DescribeTargetHealth2Request, options?: RequestOptions): ApiPromise<undefined, Targets.DescribeTargetHealth2Error>`
- **Wire**: `POST /?Action=DescribeTargetHealth`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `Targets.DescribeTargetHealth2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Targets.DescribeTargetHealth2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeTargetHealthRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeTargetHealthRequest` | `actionDescribeTargetHealthRequestSchema` | `src/models/action-describe-target-health-request.ts` |

### registerTargets

- **Signature**: `registerTargets(request: Targets.RegisterTargetsRequest, options?: RequestOptions): ApiPromise<undefined, Targets.RegisterTargetsError>`
- **Wire**: `POST /?Action=RegisterTargets`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `Targets.RegisterTargetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Targets.RegisterTargetsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionRegisterTargetsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionRegisterTargetsRequest` | `actionRegisterTargetsRequestSchema` | `src/models/action-register-targets-request.ts` |

