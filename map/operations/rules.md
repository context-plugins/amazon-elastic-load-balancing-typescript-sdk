<!-- Generated file — do not edit; regenerated with the SDK. -->

# Rules — operations

Accessor: `client.rules` · Source: `src/resources/rules.ts` · 4 operations · Request and error types: namespace `Rules`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-elastic-load-balancing`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createRule

- **Signature**: `createRule(request: Rules.CreateRuleRequest, options?: RequestOptions): ApiPromise<undefined, Rules.CreateRuleError>`
- **Wire**: `POST /?Action=CreateRule`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `Rules.CreateRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Rules.CreateRuleRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateRuleRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateRuleRequest` | `actionCreateRuleRequestSchema` | `src/models/action-create-rule-request.ts` |

### deleteRule

- **Signature**: `deleteRule(request: Rules.DeleteRuleRequest, options?: RequestOptions): ApiPromise<undefined, Rules.DeleteRuleError>`
- **Wire**: `POST /?Action=DeleteRule`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `Rules.DeleteRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Rules.DeleteRuleRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteRuleRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteRuleRequest` | `actionDeleteRuleRequestSchema` | `src/models/action-delete-rule-request.ts` |

### describeRules

- **Signature**: `describeRules(request: Rules.DescribeRulesRequest, options?: RequestOptions): ApiPromise<undefined, Rules.DescribeRulesError>`
- **Wire**: `POST /?Action=DescribeRules`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `Rules.DescribeRulesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Rules.DescribeRulesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeRulesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeRulesRequest` | `actionDescribeRulesRequestSchema` | `src/models/action-describe-rules-request.ts` |

### modifyRule

- **Signature**: `modifyRule(request: Rules.ModifyRuleRequest, options?: RequestOptions): ApiPromise<undefined, Rules.ModifyRuleError>`
- **Wire**: `POST /?Action=ModifyRule`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonElasticLoadBalancingError` with `kind: "api"`, an instance of `Rules.ModifyRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Rules.ModifyRuleRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionModifyRuleRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionModifyRuleRequest` | `actionModifyRuleRequestSchema` | `src/models/action-modify-rule-request.ts` |

