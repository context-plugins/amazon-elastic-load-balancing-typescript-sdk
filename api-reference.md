# Reference

> Source: [AmazonElasticLoadBalancingClient](src/client.ts)

## ListenerCertificate

> Source: [ListenerCertificate](src/resources/listener-certificate.ts)

<details>
<summary><code>addListenerCertificates(request: ListenerCertificate.AddListenerCertificatesRequest, options?: RequestOptions): ApiPromise&lt;undefined, ListenerCertificate.AddListenerCertificatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds the specified SSL server certificate to the certificate list for the specified HTTPS or TLS listener. If the certificate in already in the certificate list, the call is successful but the certificate is not added again. For more information, see SSL certificates in the Application Load Balancers Guide or Server certificates in the Network Load Balancers Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.listenerCertificate.addListenerCertificates({
    body2: { listenerArn: "some example string", certificates: [{}] },
  });
} catch (err) {
  // TODO: Handle 'err' of type ListenerCertificate.AddListenerCertificatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.listenerCertificate
  .addListenerCertificates({ body2: { listenerArn: "some example string", certificates: [{}] } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionAddListenerCertificatesRequest](src/models/action-add-listener-certificates-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listenerCertificate.addListenerCertificates(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ListenerCertificate.AddListenerCertificatesError](src/resources/listener-certificate.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listenerCertificate.addListenerCertificates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ListenerCertificate.AddListenerCertificatesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeListenerCertificates(request: ListenerCertificate.DescribeListenerCertificatesRequest, options?: RequestOptions): ApiPromise&lt;undefined, ListenerCertificate.DescribeListenerCertificatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the default certificate and the certificate list for the specified HTTPS or TLS listener. If the default certificate is also in the certificate list, it appears twice in the results (once with IsDefault set to true and once with IsDefault set to false). For more information, see SSL certificates in the Application Load Balancers Guide or Server certificates in the Network Load Balancers Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.listenerCertificate.describeListenerCertificates({
    body2: { listenerArn: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type ListenerCertificate.DescribeListenerCertificatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.listenerCertificate
  .describeListenerCertificates({ body2: { listenerArn: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeListenerCertificatesRequest](src/models/action-describe-listener-certificates-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listenerCertificate.describeListenerCertificates(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ListenerCertificate.DescribeListenerCertificatesError](src/resources/listener-certificate.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listenerCertificate.describeListenerCertificates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ListenerCertificate.DescribeListenerCertificatesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeListenerCertificates(request: ListenerCertificate.RemoveListenerCertificatesRequest, options?: RequestOptions): ApiPromise&lt;undefined, ListenerCertificate.RemoveListenerCertificatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the specified certificate from the certificate list for the specified HTTPS or TLS listener.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.listenerCertificate.removeListenerCertificates({
    body2: { listenerArn: "some example string", certificates: [{}] },
  });
} catch (err) {
  // TODO: Handle 'err' of type ListenerCertificate.RemoveListenerCertificatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.listenerCertificate
  .removeListenerCertificates({ body2: { listenerArn: "some example string", certificates: [{}] } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionRemoveListenerCertificatesRequest](src/models/action-remove-listener-certificates-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listenerCertificate.removeListenerCertificates(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ListenerCertificate.RemoveListenerCertificatesError](src/resources/listener-certificate.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listenerCertificate.removeListenerCertificates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ListenerCertificate.RemoveListenerCertificatesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Listeners

> Source: [Listeners](src/resources/listeners.ts)

<details>
<summary><code>createListener(request: Listeners.CreateListenerRequest, options?: RequestOptions): ApiPromise&lt;undefined, Listeners.CreateListenerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a listener for the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. For more information, see the following: Listeners for your Application Load Balancers Listeners for your Network Load Balancers Listeners for your Gateway Load Balancers This operation is idempotent, which means that it completes at most one time. If you attempt to create multiple listeners with the same settings, each call succeeds.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.listeners.createListener({
    body2: { loadBalancerArn: "some example string", defaultActions: [{ type: Type.Forward }] },
  });
} catch (err) {
  // TODO: Handle 'err' of type Listeners.CreateListenerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.listeners
  .createListener({
    body2: { loadBalancerArn: "some example string", defaultActions: [{ type: Type.Forward }] },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionCreateListenerRequest](src/models/action-create-listener-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listeners.createListener(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Listeners.CreateListenerError](src/resources/listeners.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listeners.createListener(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Listeners.CreateListenerError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteListener(request: Listeners.DeleteListenerRequest, options?: RequestOptions): ApiPromise&lt;undefined, Listeners.DeleteListenerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified listener. Alternatively, your listener is deleted when you delete the load balancer to which it is attached.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.listeners.deleteListener({ body2: { listenerArn: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Listeners.DeleteListenerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.listeners
  .deleteListener({ body2: { listenerArn: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeleteListenerRequest](src/models/action-delete-listener-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listeners.deleteListener(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Listeners.DeleteListenerError](src/resources/listeners.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listeners.deleteListener(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Listeners.DeleteListenerError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeListeners(request: Listeners.DescribeListenersRequest, options?: RequestOptions): ApiPromise&lt;undefined, Listeners.DescribeListenersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the specified listeners or the listeners for the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. You must specify either a load balancer or one or more listeners.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.listeners.describeListeners({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Listeners.DescribeListenersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.listeners.describeListeners({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeListenersRequest](src/models/action-describe-listeners-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listeners.describeListeners(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Listeners.DescribeListenersError](src/resources/listeners.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listeners.describeListeners(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Listeners.DescribeListenersError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>modifyListener(request: Listeners.ModifyListenerRequest, options?: RequestOptions): ApiPromise&lt;undefined, Listeners.ModifyListenerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Replaces the specified properties of the specified listener. Any properties that you do not specify remain unchanged. Changing the protocol from HTTPS to HTTP, or from TLS to TCP, removes the security policy and default certificate properties. If you change the protocol from HTTP to HTTPS, or from TCP to TLS, you must add the security policy and default certificate properties. To add an item to a list, remove an item from a list, or update an item in a list, you must provide the entire list. For example, to add an action, specify a list with the current actions plus the new action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.listeners.modifyListener({ body2: { listenerArn: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Listeners.ModifyListenerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.listeners
  .modifyListener({ body2: { listenerArn: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionModifyListenerRequest](src/models/action-modify-listener-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listeners.modifyListener(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Listeners.ModifyListenerError](src/resources/listeners.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listeners.modifyListener(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Listeners.ModifyListenerError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## LoadBalancerPolicy

> Source: [LoadBalancerPolicy](src/resources/load-balancer-policy.ts)

<details>
<summary><code>createLoadBalancerPolicy(request: LoadBalancerPolicy.CreateLoadBalancerPolicyRequest, options?: RequestOptions): ApiPromise&lt;undefined, LoadBalancerPolicy.CreateLoadBalancerPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a policy with the specified attributes for the specified load balancer. Policies are settings that are saved for your load balancer and that can be applied to the listener or the application server, depending on the policy type.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.loadBalancerPolicy.createLoadBalancerPolicy({
    body2: {
      loadBalancerName: "some example string",
      policyName: "some example string",
      policyTypeName: "some example string",
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type LoadBalancerPolicy.CreateLoadBalancerPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.loadBalancerPolicy
  .createLoadBalancerPolicy({
    body2: {
      loadBalancerName: "some example string",
      policyName: "some example string",
      policyTypeName: "some example string",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionCreateLoadBalancerPolicyRequest](src/models/action-create-load-balancer-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.loadBalancerPolicy.createLoadBalancerPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LoadBalancerPolicy.CreateLoadBalancerPolicyError](src/resources/load-balancer-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.loadBalancerPolicy.createLoadBalancerPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LoadBalancerPolicy.CreateLoadBalancerPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteLoadBalancerPolicy(request: LoadBalancerPolicy.DeleteLoadBalancerPolicyRequest, options?: RequestOptions): ApiPromise&lt;undefined, LoadBalancerPolicy.DeleteLoadBalancerPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified policy from the specified load balancer. This policy must not be enabled for any listeners.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.loadBalancerPolicy.deleteLoadBalancerPolicy({
    body2: { loadBalancerName: "some example string", policyName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type LoadBalancerPolicy.DeleteLoadBalancerPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.loadBalancerPolicy
  .deleteLoadBalancerPolicy({
    body2: { loadBalancerName: "some example string", policyName: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeleteLoadBalancerPolicyRequest](src/models/action-delete-load-balancer-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.loadBalancerPolicy.deleteLoadBalancerPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LoadBalancerPolicy.DeleteLoadBalancerPolicyError](src/resources/load-balancer-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.loadBalancerPolicy.deleteLoadBalancerPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LoadBalancerPolicy.DeleteLoadBalancerPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeLoadBalancerPolicies(request: LoadBalancerPolicy.DescribeLoadBalancerPoliciesRequest, options?: RequestOptions): ApiPromise&lt;undefined, LoadBalancerPolicy.DescribeLoadBalancerPoliciesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the specified policies. If you specify a load balancer name, the action returns the descriptions of all policies created for the load balancer. If you specify a policy name associated with your load balancer, the action returns the description of that policy. If you don't specify a load balancer name, the action returns descriptions of the specified sample policies, or descriptions of all sample policies. The names of the sample policies have the ELBSample- prefix.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.loadBalancerPolicy.describeLoadBalancerPolicies({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type LoadBalancerPolicy.DescribeLoadBalancerPoliciesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.loadBalancerPolicy.describeLoadBalancerPolicies({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeLoadBalancerPoliciesRequest](src/models/action-describe-load-balancer-policies-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.loadBalancerPolicy.describeLoadBalancerPolicies(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LoadBalancerPolicy.DescribeLoadBalancerPoliciesError](src/resources/load-balancer-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.loadBalancerPolicy.describeLoadBalancerPolicies(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LoadBalancerPolicy.DescribeLoadBalancerPoliciesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>setLoadBalancerPoliciesForBackendServer(request: LoadBalancerPolicy.SetLoadBalancerPoliciesForBackendServerRequest, options?: RequestOptions): ApiPromise&lt;undefined, LoadBalancerPolicy.SetLoadBalancerPoliciesForBackendServerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Replaces the set of policies associated with the specified port on which the EC2 instance is listening with a new set of policies. At this time, only the back-end server authentication policy type can be applied to the instance ports; this policy type is composed of multiple public key policies. Each time you use SetLoadBalancerPoliciesForBackendServer to enable the policies, use the PolicyNames parameter to list the policies that you want to enable. You can use DescribeLoadBalancers or DescribeLoadBalancerPolicies to verify that the policy is associated with the EC2 instance. For more information about enabling back-end instance authentication, see Configure Back-end Instance Authentication in the Classic Load Balancers Guide. For more information about Proxy Protocol, see Configure Proxy Protocol Support in the Classic Load Balancers Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.loadBalancerPolicy.setLoadBalancerPoliciesForBackendServer({
    body2: { loadBalancerName: "some example string", instancePort: 1, policyNames: ["some example string"] },
  });
} catch (err) {
  // TODO: Handle 'err' of type LoadBalancerPolicy.SetLoadBalancerPoliciesForBackendServerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.loadBalancerPolicy
  .setLoadBalancerPoliciesForBackendServer({
    body2: { loadBalancerName: "some example string", instancePort: 1, policyNames: ["some example string"] },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionSetLoadBalancerPoliciesForBackendServerRequest](src/models/action-set-load-balancer-policies-for-backend-server-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.loadBalancerPolicy.setLoadBalancerPoliciesForBackendServer(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LoadBalancerPolicy.SetLoadBalancerPoliciesForBackendServerError](src/resources/load-balancer-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.loadBalancerPolicy.setLoadBalancerPoliciesForBackendServer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LoadBalancerPolicy.SetLoadBalancerPoliciesForBackendServerError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## LoadBalancers

> Source: [LoadBalancers](src/resources/load-balancers.ts)

<details>
<summary><code>attachLoadBalancerToSubnets(request: LoadBalancers.AttachLoadBalancerToSubnetsRequest, options?: RequestOptions): ApiPromise&lt;undefined, LoadBalancers.AttachLoadBalancerToSubnetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds one or more subnets to the set of configured subnets for the specified load balancer. The load balancer evenly distributes requests across all registered subnets. For more information, see Add or Remove Subnets for Your Load Balancer in a VPC in the Classic Load Balancers Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.loadBalancers.attachLoadBalancerToSubnets({
    body2: { loadBalancerName: "some example string", subnets: ["some example string"] },
  });
} catch (err) {
  // TODO: Handle 'err' of type LoadBalancers.AttachLoadBalancerToSubnetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.loadBalancers
  .attachLoadBalancerToSubnets({
    body2: { loadBalancerName: "some example string", subnets: ["some example string"] },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionAttachLoadBalancerToSubnetsRequest](src/models/action-attach-load-balancer-to-subnets-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.loadBalancers.attachLoadBalancerToSubnets(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LoadBalancers.AttachLoadBalancerToSubnetsError](src/resources/load-balancers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.loadBalancers.attachLoadBalancerToSubnets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LoadBalancers.AttachLoadBalancerToSubnetsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createLoadBalancer(request: LoadBalancers.CreateLoadBalancerRequest, options?: RequestOptions): ApiPromise&lt;undefined, LoadBalancers.CreateLoadBalancerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. For more information, see the following: Application Load Balancers Network Load Balancers Gateway Load Balancers This operation is idempotent, which means that it completes at most one time. If you attempt to create multiple load balancers with the same settings, each call succeeds.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.loadBalancers.createLoadBalancer({ body2: { name: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type LoadBalancers.CreateLoadBalancerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.loadBalancers
  .createLoadBalancer({ body2: { name: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionCreateLoadBalancerRequest](src/models/action-create-load-balancer-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.loadBalancers.createLoadBalancer(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LoadBalancers.CreateLoadBalancerError](src/resources/load-balancers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.loadBalancers.createLoadBalancer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LoadBalancers.CreateLoadBalancerError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteLoadBalancer(request: LoadBalancers.DeleteLoadBalancerRequest, options?: RequestOptions): ApiPromise&lt;undefined, LoadBalancers.DeleteLoadBalancerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. Deleting a load balancer also deletes its listeners. You can't delete a load balancer if deletion protection is enabled. If the load balancer does not exist or has already been deleted, the call succeeds. Deleting a load balancer does not affect its registered targets. For example, your EC2 instances continue to run and are still registered to their target groups. If you no longer need these EC2 instances, you can stop or terminate them.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.loadBalancers.deleteLoadBalancer({ body2: { loadBalancerArn: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type LoadBalancers.DeleteLoadBalancerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.loadBalancers
  .deleteLoadBalancer({ body2: { loadBalancerArn: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeleteLoadBalancerRequest](src/models/action-delete-load-balancer-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.loadBalancers.deleteLoadBalancer(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LoadBalancers.DeleteLoadBalancerError](src/resources/load-balancers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.loadBalancers.deleteLoadBalancer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LoadBalancers.DeleteLoadBalancerError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeLoadBalancers(request: LoadBalancers.DescribeLoadBalancersRequest, options?: RequestOptions): ApiPromise&lt;undefined, LoadBalancers.DescribeLoadBalancersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the specified load balancers or all of your load balancers.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.loadBalancers.describeLoadBalancers({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type LoadBalancers.DescribeLoadBalancersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.loadBalancers.describeLoadBalancers({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeLoadBalancersRequest](src/models/action-describe-load-balancers-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.loadBalancers.describeLoadBalancers(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LoadBalancers.DescribeLoadBalancersError](src/resources/load-balancers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.loadBalancers.describeLoadBalancers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LoadBalancers.DescribeLoadBalancersError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>detachLoadBalancerFromSubnets(request: LoadBalancers.DetachLoadBalancerFromSubnetsRequest, options?: RequestOptions): ApiPromise&lt;undefined, LoadBalancers.DetachLoadBalancerFromSubnetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the specified subnets from the set of configured subnets for the load balancer. After a subnet is removed, all EC2 instances registered with the load balancer in the removed subnet go into the OutOfService state. Then, the load balancer balances the traffic among the remaining routable subnets.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.loadBalancers.detachLoadBalancerFromSubnets({
    body2: { loadBalancerName: "some example string", subnets: ["some example string"] },
  });
} catch (err) {
  // TODO: Handle 'err' of type LoadBalancers.DetachLoadBalancerFromSubnetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.loadBalancers
  .detachLoadBalancerFromSubnets({
    body2: { loadBalancerName: "some example string", subnets: ["some example string"] },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDetachLoadBalancerFromSubnetsRequest](src/models/action-detach-load-balancer-from-subnets-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.loadBalancers.detachLoadBalancerFromSubnets(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LoadBalancers.DetachLoadBalancerFromSubnetsError](src/resources/load-balancers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.loadBalancers.detachLoadBalancerFromSubnets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LoadBalancers.DetachLoadBalancerFromSubnetsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>modifyLoadBalancerAttributes(request: LoadBalancers.ModifyLoadBalancerAttributesRequest, options?: RequestOptions): ApiPromise&lt;undefined, LoadBalancers.ModifyLoadBalancerAttributesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the specified attributes of the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. If any of the specified attributes can't be modified as requested, the call fails. Any existing attributes that you do not modify retain their current values.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.loadBalancers.modifyLoadBalancerAttributes({
    body2: { loadBalancerArn: "some example string", attributes: [{}] },
  });
} catch (err) {
  // TODO: Handle 'err' of type LoadBalancers.ModifyLoadBalancerAttributesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.loadBalancers
  .modifyLoadBalancerAttributes({ body2: { loadBalancerArn: "some example string", attributes: [{}] } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionModifyLoadBalancerAttributesRequest](src/models/action-modify-load-balancer-attributes-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.loadBalancers.modifyLoadBalancerAttributes(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[LoadBalancers.ModifyLoadBalancerAttributesError](src/resources/load-balancers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.loadBalancers.modifyLoadBalancerAttributes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, LoadBalancers.ModifyLoadBalancerAttributesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>applySecurityGroupsToLoadBalancer(request: Operations.ApplySecurityGroupsToLoadBalancerRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ApplySecurityGroupsToLoadBalancerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associates one or more security groups with your load balancer in a virtual private cloud (VPC). The specified security groups override the previously associated security groups. For more information, see Security Groups for Load Balancers in a VPC in the Classic Load Balancers Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.applySecurityGroupsToLoadBalancer({
    body2: { loadBalancerName: "some example string", securityGroups: ["some example string"] },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ApplySecurityGroupsToLoadBalancerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .applySecurityGroupsToLoadBalancer({
    body2: { loadBalancerName: "some example string", securityGroups: ["some example string"] },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionApplySecurityGroupsToLoadBalancerRequest](src/models/action-apply-security-groups-to-load-balancer-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.applySecurityGroupsToLoadBalancer(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ApplySecurityGroupsToLoadBalancerError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.applySecurityGroupsToLoadBalancer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ApplySecurityGroupsToLoadBalancerError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>configureHealthCheck(request: Operations.ConfigureHealthCheckRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ConfigureHealthCheckError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Specifies the health check settings to use when evaluating the health state of your EC2 instances. For more information, see Configure Health Checks for Your Load Balancer in the Classic Load Balancers Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.configureHealthCheck({
    body2: {
      loadBalancerName: "some example string",
      healthCheck: {
        target: "some example string",
        interval: 1,
        timeout: 1,
        unhealthyThreshold: 1,
        healthyThreshold: 1,
      },
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ConfigureHealthCheckError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .configureHealthCheck({
    body2: {
      loadBalancerName: "some example string",
      healthCheck: {
        target: "some example string",
        interval: 1,
        timeout: 1,
        unhealthyThreshold: 1,
        healthyThreshold: 1,
      },
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionConfigureHealthCheckRequest](src/models/action-configure-health-check-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.configureHealthCheck(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ConfigureHealthCheckError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.configureHealthCheck(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ConfigureHealthCheckError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createAppCookieStickinessPolicy(request: Operations.CreateAppCookieStickinessPolicyRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.CreateAppCookieStickinessPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Generates a stickiness policy with sticky session lifetimes that follow that of an application-generated cookie. This policy can be associated only with HTTP/HTTPS listeners. This policy is similar to the policy created by CreateLBCookieStickinessPolicy, except that the lifetime of the special Elastic Load Balancing cookie, AWSELB, follows the lifetime of the application-generated cookie specified in the policy configuration. The load balancer only inserts a new stickiness cookie when the application response includes a new application cookie. If the application cookie is explicitly removed or expires, the session stops being sticky until a new application cookie is issued. For more information, see Application-Controlled Session Stickiness in the Classic Load Balancers Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.createAppCookieStickinessPolicy({
    body2: {
      loadBalancerName: "some example string",
      policyName: "some example string",
      cookieName: "some example string",
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateAppCookieStickinessPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .createAppCookieStickinessPolicy({
    body2: {
      loadBalancerName: "some example string",
      policyName: "some example string",
      cookieName: "some example string",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionCreateAppCookieStickinessPolicyRequest](src/models/action-create-app-cookie-stickiness-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createAppCookieStickinessPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.CreateAppCookieStickinessPolicyError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createAppCookieStickinessPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.CreateAppCookieStickinessPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createLbCookieStickinessPolicy(request: Operations.CreateLbCookieStickinessPolicyRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.CreateLbCookieStickinessPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Generates a stickiness policy with sticky session lifetimes controlled by the lifetime of the browser (user-agent) or a specified expiration period. This policy can be associated only with HTTP/HTTPS listeners. When a load balancer implements this policy, the load balancer uses a special cookie to track the instance for each request. When the load balancer receives a request, it first checks to see if this cookie is present in the request. If so, the load balancer sends the request to the application server specified in the cookie. If not, the load balancer sends the request to a server that is chosen based on the existing load-balancing algorithm. A cookie is inserted into the response for binding subsequent requests from the same user to that server. The validity of the cookie is based on the cookie expiration time, which is specified in the policy configuration. For more information, see Duration-Based Session Stickiness in the Classic Load Balancers Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.createLbCookieStickinessPolicy({
    body2: { loadBalancerName: "some example string", policyName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateLbCookieStickinessPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .createLbCookieStickinessPolicy({
    body2: { loadBalancerName: "some example string", policyName: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionCreateLbCookieStickinessPolicyRequest](src/models/action-create-lb-cookie-stickiness-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createLbCookieStickinessPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.CreateLbCookieStickinessPolicyError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createLbCookieStickinessPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.CreateLbCookieStickinessPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createLoadBalancerListeners(request: Operations.CreateLoadBalancerListenersRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.CreateLoadBalancerListenersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates one or more listeners for the specified load balancer. If a listener with the specified port does not already exist, it is created; otherwise, the properties of the new listener must match the properties of the existing listener. For more information, see Listeners for Your Classic Load Balancer in the Classic Load Balancers Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.createLoadBalancerListeners({
    body2: {
      loadBalancerName: "some example string",
      listeners: [{ protocol: "some example string", loadBalancerPort: 1, instancePort: 1 }],
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateLoadBalancerListenersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .createLoadBalancerListeners({
    body2: {
      loadBalancerName: "some example string",
      listeners: [{ protocol: "some example string", loadBalancerPort: 1, instancePort: 1 }],
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionCreateLoadBalancerListenersRequest](src/models/action-create-load-balancer-listeners-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createLoadBalancerListeners(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.CreateLoadBalancerListenersError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createLoadBalancerListeners(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.CreateLoadBalancerListenersError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteLoadBalancerListeners(request: Operations.DeleteLoadBalancerListenersRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DeleteLoadBalancerListenersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified listeners from the specified load balancer.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.deleteLoadBalancerListeners({
    body2: { loadBalancerName: "some example string", loadBalancerPorts: [1] },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeleteLoadBalancerListenersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .deleteLoadBalancerListeners({ body2: { loadBalancerName: "some example string", loadBalancerPorts: [1] } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeleteLoadBalancerListenersRequest](src/models/action-delete-load-balancer-listeners-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deleteLoadBalancerListeners(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DeleteLoadBalancerListenersError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deleteLoadBalancerListeners(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DeleteLoadBalancerListenersError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteSharedTrustStoreAssociation(request: Operations.DeleteSharedTrustStoreAssociationRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DeleteSharedTrustStoreAssociationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a shared trust store association.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.deleteSharedTrustStoreAssociation({
    body2: { trustStoreArn: "some example string", resourceArn: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeleteSharedTrustStoreAssociationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .deleteSharedTrustStoreAssociation({
    body2: { trustStoreArn: "some example string", resourceArn: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeleteSharedTrustStoreAssociationRequest](src/models/action-delete-shared-trust-store-association-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deleteSharedTrustStoreAssociation(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DeleteSharedTrustStoreAssociationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deleteSharedTrustStoreAssociation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DeleteSharedTrustStoreAssociationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deregisterInstancesFromLoadBalancer(request: Operations.DeregisterInstancesFromLoadBalancerRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DeregisterInstancesFromLoadBalancerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deregisters the specified instances from the specified load balancer. After the instance is deregistered, it no longer receives traffic from the load balancer. You can use DescribeLoadBalancers to verify that the instance is deregistered from the load balancer. For more information, see Register or De-Register EC2 Instances in the Classic Load Balancers Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.deregisterInstancesFromLoadBalancer({
    body2: { loadBalancerName: "some example string", instances: [{}] },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeregisterInstancesFromLoadBalancerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .deregisterInstancesFromLoadBalancer({
    body2: { loadBalancerName: "some example string", instances: [{}] },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeregisterInstancesFromLoadBalancerRequest](src/models/action-deregister-instances-from-load-balancer-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deregisterInstancesFromLoadBalancer(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DeregisterInstancesFromLoadBalancerError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deregisterInstancesFromLoadBalancer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DeregisterInstancesFromLoadBalancerError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeAccountLimits(request: Operations.DescribeAccountLimitsRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the current Elastic Load Balancing resource limits for your Amazon Web Services account. For more information, see the following: Quotas for your Application Load Balancers Quotas for your Network Load Balancers Quotas for your Gateway Load Balancers

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeAccountLimits({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.describeAccountLimits({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeAccountLimitsRequest](src/models/action-describe-account-limits-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeAccountLimits(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.operations.describeAccountLimits(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeCapacityReservation(request: Operations.DescribeCapacityReservationRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeCapacityReservationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the capacity reservation status for the specified load balancer.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeCapacityReservation({ body2: { loadBalancerArn: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeCapacityReservationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeCapacityReservation({ body2: { loadBalancerArn: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeCapacityReservationRequest](src/models/action-describe-capacity-reservation-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeCapacityReservation(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeCapacityReservationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeCapacityReservation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeCapacityReservationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeInstanceHealth(request: Operations.DescribeInstanceHealthRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeInstanceHealthError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the state of the specified instances with respect to the specified load balancer. If no instances are specified, the call describes the state of all instances that are currently registered with the load balancer. If instances are specified, their state is returned even if they are no longer registered with the load balancer. The state of terminated instances is not returned.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeInstanceHealth({ body2: { loadBalancerName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeInstanceHealthError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeInstanceHealth({ body2: { loadBalancerName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeInstanceHealthRequest](src/models/action-describe-instance-health-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeInstanceHealth(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeInstanceHealthError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeInstanceHealth(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeInstanceHealthError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeListenerAttributes(request: Operations.DescribeListenerAttributesRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeListenerAttributesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the attributes for the specified listener.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeListenerAttributes({ body2: { listenerArn: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeListenerAttributesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeListenerAttributes({ body2: { listenerArn: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeListenerAttributesRequest](src/models/action-describe-listener-attributes-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeListenerAttributes(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeListenerAttributesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeListenerAttributes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeListenerAttributesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeLoadBalancerAttributes(request: Operations.DescribeLoadBalancerAttributesRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeLoadBalancerAttributesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the attributes for the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. For more information, see the following: Load balancer attributes in the Application Load Balancers Guide Load balancer attributes in the Network Load Balancers Guide Load balancer attributes in the Gateway Load Balancers Guide

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeLoadBalancerAttributes({
    body2: { loadBalancerArn: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeLoadBalancerAttributesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeLoadBalancerAttributes({ body2: { loadBalancerArn: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeLoadBalancerAttributesRequest](src/models/action-describe-load-balancer-attributes-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeLoadBalancerAttributes(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeLoadBalancerAttributesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeLoadBalancerAttributes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeLoadBalancerAttributesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeLoadBalancerPolicyTypes(request: Operations.DescribeLoadBalancerPolicyTypesRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeLoadBalancerPolicyTypesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the specified load balancer policy types or all load balancer policy types. The description of each type indicates how it can be used. For example, some policies can be used only with layer 7 listeners, some policies can be used only with layer 4 listeners, and some policies can be used only with your EC2 instances. You can use CreateLoadBalancerPolicy to create a policy configuration for any of these policy types. Then, depending on the policy type, use either SetLoadBalancerPoliciesOfListener or SetLoadBalancerPoliciesForBackendServer to set the policy.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeLoadBalancerPolicyTypes({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeLoadBalancerPolicyTypesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.describeLoadBalancerPolicyTypes({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeLoadBalancerPolicyTypesRequest](src/models/action-describe-load-balancer-policy-types-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeLoadBalancerPolicyTypes(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeLoadBalancerPolicyTypesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeLoadBalancerPolicyTypes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeLoadBalancerPolicyTypesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeSslPolicies(request: Operations.DescribeSslPoliciesRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeSslPoliciesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the specified policies or all policies used for SSL negotiation. For more information, see Security policies in the Application Load Balancers Guide and Security policies in the Network Load Balancers Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeSslPolicies({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeSslPoliciesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.describeSslPolicies({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeSslPoliciesRequest](src/models/action-describe-ssl-policies-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeSslPolicies(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeSslPoliciesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeSslPolicies(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeSslPoliciesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeTargetGroupAttributes(request: Operations.DescribeTargetGroupAttributesRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeTargetGroupAttributesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the attributes for the specified target group. For more information, see the following: Target group attributes in the Application Load Balancers Guide Target group attributes in the Network Load Balancers Guide Target group attributes in the Gateway Load Balancers Guide

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeTargetGroupAttributes({ body2: { targetGroupArn: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeTargetGroupAttributesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeTargetGroupAttributes({ body2: { targetGroupArn: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeTargetGroupAttributesRequest](src/models/action-describe-target-group-attributes-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeTargetGroupAttributes(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeTargetGroupAttributesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeTargetGroupAttributes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeTargetGroupAttributesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeTargetHealth(request: Operations.DescribeTargetHealthRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeTargetHealthError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the health of the specified targets or all of your targets.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeTargetHealth({ body2: { targetGroupArn: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeTargetHealthError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeTargetHealth({ body2: { targetGroupArn: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeTargetHealthRequest](src/models/action-describe-target-health-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeTargetHealth(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeTargetHealthError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeTargetHealth(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeTargetHealthError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeTrustStoreAssociations(request: Operations.DescribeTrustStoreAssociationsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeTrustStoreAssociationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes all resources associated with the specified trust store.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeTrustStoreAssociations({ body2: { trustStoreArn: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeTrustStoreAssociationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeTrustStoreAssociations({ body2: { trustStoreArn: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeTrustStoreAssociationsRequest](src/models/action-describe-trust-store-associations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeTrustStoreAssociations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeTrustStoreAssociationsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeTrustStoreAssociations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeTrustStoreAssociationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disableAvailabilityZonesForLoadBalancer(request: Operations.DisableAvailabilityZonesForLoadBalancerRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DisableAvailabilityZonesForLoadBalancerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the specified Availability Zones from the set of Availability Zones for the specified load balancer in EC2-Classic or a default VPC. For load balancers in a non-default VPC, use DetachLoadBalancerFromSubnets. There must be at least one Availability Zone registered with a load balancer at all times. After an Availability Zone is removed, all instances registered with the load balancer that are in the removed Availability Zone go into the OutOfService state. Then, the load balancer attempts to equally balance the traffic among its remaining Availability Zones. For more information, see Add or Remove Availability Zones in the Classic Load Balancers Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.disableAvailabilityZonesForLoadBalancer({
    body2: { loadBalancerName: "some example string", availabilityZones: ["some example string"] },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DisableAvailabilityZonesForLoadBalancerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .disableAvailabilityZonesForLoadBalancer({
    body2: { loadBalancerName: "some example string", availabilityZones: ["some example string"] },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDisableAvailabilityZonesForLoadBalancerRequest](src/models/action-disable-availability-zones-for-load-balancer-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.disableAvailabilityZonesForLoadBalancer(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DisableAvailabilityZonesForLoadBalancerError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.disableAvailabilityZonesForLoadBalancer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DisableAvailabilityZonesForLoadBalancerError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>enableAvailabilityZonesForLoadBalancer(request: Operations.EnableAvailabilityZonesForLoadBalancerRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.EnableAvailabilityZonesForLoadBalancerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds the specified Availability Zones to the set of Availability Zones for the specified load balancer in EC2-Classic or a default VPC. For load balancers in a non-default VPC, use AttachLoadBalancerToSubnets. The load balancer evenly distributes requests across all its registered Availability Zones that contain instances. For more information, see Add or Remove Availability Zones in the Classic Load Balancers Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.enableAvailabilityZonesForLoadBalancer({
    body2: { loadBalancerName: "some example string", availabilityZones: ["some example string"] },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.EnableAvailabilityZonesForLoadBalancerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .enableAvailabilityZonesForLoadBalancer({
    body2: { loadBalancerName: "some example string", availabilityZones: ["some example string"] },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionEnableAvailabilityZonesForLoadBalancerRequest](src/models/action-enable-availability-zones-for-load-balancer-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.enableAvailabilityZonesForLoadBalancer(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.EnableAvailabilityZonesForLoadBalancerError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.enableAvailabilityZonesForLoadBalancer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.EnableAvailabilityZonesForLoadBalancerError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getResourcePolicy(request: Operations.GetResourcePolicyRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetResourcePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the resource policy for a specified resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getResourcePolicy({ body2: { resourceArn: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetResourcePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getResourcePolicy({ body2: { resourceArn: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionGetResourcePolicyRequest](src/models/action-get-resource-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getResourcePolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetResourcePolicyError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getResourcePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetResourcePolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTrustStoreCaCertificatesBundle(request: Operations.GetTrustStoreCaCertificatesBundleRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetTrustStoreCaCertificatesBundleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the ca certificate bundle. This action returns a pre-signed S3 URI which is active for ten minutes.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getTrustStoreCaCertificatesBundle({
    body2: { trustStoreArn: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetTrustStoreCaCertificatesBundleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getTrustStoreCaCertificatesBundle({ body2: { trustStoreArn: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionGetTrustStoreCaCertificatesBundleRequest](src/models/action-get-trust-store-ca-certificates-bundle-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getTrustStoreCaCertificatesBundle(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetTrustStoreCaCertificatesBundleError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getTrustStoreCaCertificatesBundle(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetTrustStoreCaCertificatesBundleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTrustStoreRevocationContent(request: Operations.GetTrustStoreRevocationContentRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetTrustStoreRevocationContentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the specified revocation file. This action returns a pre-signed S3 URI which is active for ten minutes.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getTrustStoreRevocationContent({
    body2: { trustStoreArn: "some example string", revocationId: 1 },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetTrustStoreRevocationContentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getTrustStoreRevocationContent({ body2: { trustStoreArn: "some example string", revocationId: 1 } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionGetTrustStoreRevocationContentRequest](src/models/action-get-trust-store-revocation-content-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getTrustStoreRevocationContent(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetTrustStoreRevocationContentError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getTrustStoreRevocationContent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetTrustStoreRevocationContentError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>modifyCapacityReservation(request: Operations.ModifyCapacityReservationRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ModifyCapacityReservationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the capacity reservation of the specified load balancer. When modifying capacity reservation, you must include at least one MinimumLoadBalancerCapacity or ResetCapacityReservation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.modifyCapacityReservation({ body2: { loadBalancerArn: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ModifyCapacityReservationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .modifyCapacityReservation({ body2: { loadBalancerArn: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionModifyCapacityReservationRequest](src/models/action-modify-capacity-reservation-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.modifyCapacityReservation(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ModifyCapacityReservationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.modifyCapacityReservation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ModifyCapacityReservationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>modifyIpPools(request: Operations.ModifyIpPoolsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ModifyIpPoolsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

[Application Load Balancers] Modify the IP pool associated to a load balancer.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.modifyIpPools({ body2: { loadBalancerArn: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ModifyIpPoolsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .modifyIpPools({ body2: { loadBalancerArn: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionModifyIpPoolsRequest](src/models/action-modify-ip-pools-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.modifyIpPools(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ModifyIpPoolsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.modifyIpPools(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ModifyIpPoolsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>modifyListenerAttributes(request: Operations.ModifyListenerAttributesRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ModifyListenerAttributesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the specified attributes of the specified listener.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.modifyListenerAttributes({
    body2: { listenerArn: "some example string", attributes: [{}] },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ModifyListenerAttributesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .modifyListenerAttributes({ body2: { listenerArn: "some example string", attributes: [{}] } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionModifyListenerAttributesRequest](src/models/action-modify-listener-attributes-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.modifyListenerAttributes(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ModifyListenerAttributesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.modifyListenerAttributes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ModifyListenerAttributesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>modifyLoadBalancerAttributes2(request: Operations.ModifyLoadBalancerAttributes2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ModifyLoadBalancerAttributes2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the specified attributes of the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. If any of the specified attributes can't be modified as requested, the call fails. Any existing attributes that you do not modify retain their current values.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.modifyLoadBalancerAttributes2({
    body2: { loadBalancerArn: "some example string", attributes: [{}] },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ModifyLoadBalancerAttributes2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .modifyLoadBalancerAttributes2({ body2: { loadBalancerArn: "some example string", attributes: [{}] } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionModifyLoadBalancerAttributesRequest](src/models/action-modify-load-balancer-attributes-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.modifyLoadBalancerAttributes2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ModifyLoadBalancerAttributes2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.modifyLoadBalancerAttributes2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ModifyLoadBalancerAttributes2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>modifyTargetGroupAttributes(request: Operations.ModifyTargetGroupAttributesRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ModifyTargetGroupAttributesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the specified attributes of the specified target group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.modifyTargetGroupAttributes({
    body2: { targetGroupArn: "some example string", attributes: [{}] },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ModifyTargetGroupAttributesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .modifyTargetGroupAttributes({ body2: { targetGroupArn: "some example string", attributes: [{}] } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionModifyTargetGroupAttributesRequest](src/models/action-modify-target-group-attributes-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.modifyTargetGroupAttributes(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ModifyTargetGroupAttributesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.modifyTargetGroupAttributes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ModifyTargetGroupAttributesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>registerInstancesWithLoadBalancer(request: Operations.RegisterInstancesWithLoadBalancerRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.RegisterInstancesWithLoadBalancerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds the specified instances to the specified load balancer. The instance must be a running instance in the same network as the load balancer (EC2-Classic or the same VPC). If you have EC2-Classic instances and a load balancer in a VPC with ClassicLink enabled, you can link the EC2-Classic instances to that VPC and then register the linked EC2-Classic instances with the load balancer in the VPC. Note that RegisterInstanceWithLoadBalancer completes when the request has been registered. Instance registration takes a little time to complete. To check the state of the registered instances, use DescribeLoadBalancers or DescribeInstanceHealth. After the instance is registered, it starts receiving traffic and requests from the load balancer. Any instance that is not in one of the Availability Zones registered for the load balancer is moved to the OutOfService state. If an Availability Zone is added to the load balancer later, any instances registered with the load balancer move to the InService state. To deregister instances from a load balancer, use DeregisterInstancesFromLoadBalancer. For more information, see Register or De-Register EC2 Instances in the Classic Load Balancers Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.registerInstancesWithLoadBalancer({
    body2: { loadBalancerName: "some example string", instances: [{}] },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.RegisterInstancesWithLoadBalancerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .registerInstancesWithLoadBalancer({ body2: { loadBalancerName: "some example string", instances: [{}] } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionRegisterInstancesWithLoadBalancerRequest](src/models/action-register-instances-with-load-balancer-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.registerInstancesWithLoadBalancer(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.RegisterInstancesWithLoadBalancerError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.registerInstancesWithLoadBalancer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.RegisterInstancesWithLoadBalancerError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>setIpAddressType(request: Operations.SetIpAddressTypeRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.SetIpAddressTypeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sets the type of IP addresses used by the subnets of the specified load balancer.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.setIpAddressType({
    body2: { loadBalancerArn: "some example string", ipAddressType: IpAddressTypeDualstack.Ipv4 },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.SetIpAddressTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .setIpAddressType({
    body2: { loadBalancerArn: "some example string", ipAddressType: IpAddressTypeDualstack.Ipv4 },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionSetIpAddressTypeRequest](src/models/action-set-ip-address-type-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.setIpAddressType(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.SetIpAddressTypeError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.setIpAddressType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.SetIpAddressTypeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>setLoadBalancerListenerSslCertificate(request: Operations.SetLoadBalancerListenerSslCertificateRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.SetLoadBalancerListenerSslCertificateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sets the certificate that terminates the specified listener's SSL connections. The specified certificate replaces any prior certificate that was used on the same load balancer and port. For more information about updating your SSL certificate, see Replace the SSL Certificate for Your Load Balancer in the Classic Load Balancers Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.setLoadBalancerListenerSslCertificate({
    body2: {
      loadBalancerName: "some example string",
      loadBalancerPort: 1,
      sslCertificateId: "some example string",
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.SetLoadBalancerListenerSslCertificateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .setLoadBalancerListenerSslCertificate({
    body2: {
      loadBalancerName: "some example string",
      loadBalancerPort: 1,
      sslCertificateId: "some example string",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionSetLoadBalancerListenerSslCertificateRequest](src/models/action-set-load-balancer-listener-ssl-certificate-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.setLoadBalancerListenerSslCertificate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.SetLoadBalancerListenerSslCertificateError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.setLoadBalancerListenerSslCertificate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.SetLoadBalancerListenerSslCertificateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>setLoadBalancerPoliciesOfListener(request: Operations.SetLoadBalancerPoliciesOfListenerRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.SetLoadBalancerPoliciesOfListenerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Replaces the current set of policies for the specified load balancer port with the specified set of policies. To enable back-end server authentication, use SetLoadBalancerPoliciesForBackendServer. For more information about setting policies, see Update the SSL Negotiation Configuration, Duration-Based Session Stickiness, and Application-Controlled Session Stickiness in the Classic Load Balancers Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.setLoadBalancerPoliciesOfListener({
    body2: {
      loadBalancerName: "some example string",
      loadBalancerPort: 1,
      policyNames: ["some example string"],
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.SetLoadBalancerPoliciesOfListenerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .setLoadBalancerPoliciesOfListener({
    body2: {
      loadBalancerName: "some example string",
      loadBalancerPort: 1,
      policyNames: ["some example string"],
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionSetLoadBalancerPoliciesOfListenerRequest](src/models/action-set-load-balancer-policies-of-listener-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.setLoadBalancerPoliciesOfListener(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.SetLoadBalancerPoliciesOfListenerError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.setLoadBalancerPoliciesOfListener(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.SetLoadBalancerPoliciesOfListenerError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>setRulePriorities(request: Operations.SetRulePrioritiesRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.SetRulePrioritiesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sets the priorities of the specified rules. You can reorder the rules as long as there are no priority conflicts in the new order. Any existing rules that you do not specify retain their current priority.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.setRulePriorities({ body2: { rulePriorities: [{}] } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.SetRulePrioritiesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.setRulePriorities({ body2: { rulePriorities: [{}] } }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionSetRulePrioritiesRequest](src/models/action-set-rule-priorities-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.setRulePriorities(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.SetRulePrioritiesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.setRulePriorities(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.SetRulePrioritiesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>setSecurityGroups(request: Operations.SetSecurityGroupsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.SetSecurityGroupsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associates the specified security groups with the specified Application Load Balancer or Network Load Balancer. The specified security groups override the previously associated security groups. You can't perform this operation on a Network Load Balancer unless you specified a security group for the load balancer when you created it. You can't associate a security group with a Gateway Load Balancer.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.setSecurityGroups({
    body2: { loadBalancerArn: "some example string", securityGroups: ["some example string"] },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.SetSecurityGroupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .setSecurityGroups({
    body2: { loadBalancerArn: "some example string", securityGroups: ["some example string"] },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionSetSecurityGroupsRequest](src/models/action-set-security-groups-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.setSecurityGroups(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.SetSecurityGroupsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.setSecurityGroups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.SetSecurityGroupsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>setSubnets(request: Operations.SetSubnetsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.SetSubnetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Enables the Availability Zones for the specified public subnets for the specified Application Load Balancer, Network Load Balancer or Gateway Load Balancer. The specified subnets replace the previously enabled subnets.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.setSubnets({ body2: { loadBalancerArn: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.SetSubnetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .setSubnets({ body2: { loadBalancerArn: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionSetSubnetsRequest](src/models/action-set-subnets-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.setSubnets(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.SetSubnetsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.setSubnets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.SetSubnetsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Rules

> Source: [Rules](src/resources/rules.ts)

<details>
<summary><code>createRule(request: Rules.CreateRuleRequest, options?: RequestOptions): ApiPromise&lt;undefined, Rules.CreateRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a rule for the specified listener. The listener must be associated with an Application Load Balancer or a dual-stack Network Load Balancer. Each rule consists of a priority, one or more actions, and one or more conditions. Rules are evaluated in priority order, from the lowest value to the highest value. When the conditions for a rule are met, its actions are performed. If the conditions for no rules are met, the actions for the default rule are performed. For more information, see Listener rules in the Application Load Balancers Guide or Listener rules in the Network Load Balancers Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.rules.createRule({
    body2: {
      listenerArn: "some example string",
      conditions: [{}],
      priority: 1,
      actions: [{ type: Type.Forward }],
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type Rules.CreateRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rules
  .createRule({
    body2: {
      listenerArn: "some example string",
      conditions: [{}],
      priority: 1,
      actions: [{ type: Type.Forward }],
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionCreateRuleRequest](src/models/action-create-rule-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rules.createRule(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Rules.CreateRuleError](src/resources/rules.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rules.createRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Rules.CreateRuleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteRule(request: Rules.DeleteRuleRequest, options?: RequestOptions): ApiPromise&lt;undefined, Rules.DeleteRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified rule. You can't delete the default rule.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.rules.deleteRule({ body2: { ruleArn: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Rules.DeleteRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rules.deleteRule({ body2: { ruleArn: "some example string" } }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeleteRuleRequest](src/models/action-delete-rule-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rules.deleteRule(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Rules.DeleteRuleError](src/resources/rules.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rules.deleteRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Rules.DeleteRuleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeRules(request: Rules.DescribeRulesRequest, options?: RequestOptions): ApiPromise&lt;undefined, Rules.DescribeRulesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the specified rules or the rules for the specified listener. You must specify either a listener or rules.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.rules.describeRules({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Rules.DescribeRulesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rules.describeRules({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeRulesRequest](src/models/action-describe-rules-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rules.describeRules(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Rules.DescribeRulesError](src/resources/rules.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rules.describeRules(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Rules.DescribeRulesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>modifyRule(request: Rules.ModifyRuleRequest, options?: RequestOptions): ApiPromise&lt;undefined, Rules.ModifyRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Replaces the specified properties of the specified rule. Any properties that you do not specify are unchanged. To add an item to a list, remove an item from a list, or update an item in a list, you must provide the entire list. For example, to add an action, specify a list with the current actions plus the new action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.rules.modifyRule({ body2: { ruleArn: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Rules.ModifyRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rules.modifyRule({ body2: { ruleArn: "some example string" } }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionModifyRuleRequest](src/models/action-modify-rule-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rules.modifyRule(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Rules.ModifyRuleError](src/resources/rules.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rules.modifyRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Rules.ModifyRuleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## TagApi

> Source: [TagApi](src/resources/tag-api.ts)

<details>
<summary><code>addTags(request: TagApi.AddTagsRequest, options?: RequestOptions): ApiPromise&lt;undefined, TagApi.AddTagsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds the specified tags to the specified Elastic Load Balancing resource. You can tag your Application Load Balancers, Network Load Balancers, Gateway Load Balancers, target groups, trust stores, listeners, and rules. Each tag consists of a key and an optional value. If a resource already has a tag with the same key, AddTags updates its value.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tagApi.addTags({
    body2: { resourceArns: ["some example string"], tags: [{ key: "some example string" }] },
  });
} catch (err) {
  // TODO: Handle 'err' of type TagApi.AddTagsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tagApi
  .addTags({ body2: { resourceArns: ["some example string"], tags: [{ key: "some example string" }] } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionAddTagsRequest](src/models/action-add-tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tagApi.addTags(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TagApi.AddTagsError](src/resources/tag-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tagApi.addTags(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TagApi.AddTagsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeTags(request: TagApi.DescribeTagsRequest, options?: RequestOptions): ApiPromise&lt;undefined, TagApi.DescribeTagsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the tags for the specified Elastic Load Balancing resources. You can describe the tags for one or more Application Load Balancers, Network Load Balancers, Gateway Load Balancers, target groups, listeners, or rules.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tagApi.describeTags({ body2: { resourceArns: ["some example string"] } });
} catch (err) {
  // TODO: Handle 'err' of type TagApi.DescribeTagsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tagApi
  .describeTags({ body2: { resourceArns: ["some example string"] } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeTagsRequest](src/models/action-describe-tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tagApi.describeTags(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TagApi.DescribeTagsError](src/resources/tag-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tagApi.describeTags(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TagApi.DescribeTagsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeTags(request: TagApi.RemoveTagsRequest, options?: RequestOptions): ApiPromise&lt;undefined, TagApi.RemoveTagsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the specified tags from the specified Elastic Load Balancing resources. You can remove the tags for one or more Application Load Balancers, Network Load Balancers, Gateway Load Balancers, target groups, listeners, or rules.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tagApi.removeTags({
    body2: { resourceArns: ["some example string"], tagKeys: ["some example string"] },
  });
} catch (err) {
  // TODO: Handle 'err' of type TagApi.RemoveTagsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tagApi
  .removeTags({ body2: { resourceArns: ["some example string"], tagKeys: ["some example string"] } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionRemoveTagsRequest](src/models/action-remove-tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tagApi.removeTags(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TagApi.RemoveTagsError](src/resources/tag-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tagApi.removeTags(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TagApi.RemoveTagsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## TargetGroups

> Source: [TargetGroups](src/resources/target-groups.ts)

<details>
<summary><code>createTargetGroup(request: TargetGroups.CreateTargetGroupRequest, options?: RequestOptions): ApiPromise&lt;undefined, TargetGroups.CreateTargetGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a target group. For more information, see the following: Target groups for your Application Load Balancers Target groups for your Network Load Balancers Target groups for your Gateway Load Balancers This operation is idempotent, which means that it completes at most one time. If you attempt to create multiple target groups with the same settings, each call succeeds.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.targetGroups.createTargetGroup({ body2: { name: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type TargetGroups.CreateTargetGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.targetGroups
  .createTargetGroup({ body2: { name: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionCreateTargetGroupRequest](src/models/action-create-target-group-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.targetGroups.createTargetGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TargetGroups.CreateTargetGroupError](src/resources/target-groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.targetGroups.createTargetGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TargetGroups.CreateTargetGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteTargetGroup(request: TargetGroups.DeleteTargetGroupRequest, options?: RequestOptions): ApiPromise&lt;undefined, TargetGroups.DeleteTargetGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified target group. You can delete a target group if it is not referenced by any actions. Deleting a target group also deletes any associated health checks. Deleting a target group does not affect its registered targets. For example, any EC2 instances continue to run until you stop or terminate them.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.targetGroups.deleteTargetGroup({ body2: { targetGroupArn: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type TargetGroups.DeleteTargetGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.targetGroups
  .deleteTargetGroup({ body2: { targetGroupArn: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeleteTargetGroupRequest](src/models/action-delete-target-group-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.targetGroups.deleteTargetGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TargetGroups.DeleteTargetGroupError](src/resources/target-groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.targetGroups.deleteTargetGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TargetGroups.DeleteTargetGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeTargetGroups(request: TargetGroups.DescribeTargetGroupsRequest, options?: RequestOptions): ApiPromise&lt;undefined, TargetGroups.DescribeTargetGroupsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the specified target groups or all of your target groups. By default, all target groups are described. Alternatively, you can specify one of the following to filter the results: the ARN of the load balancer, the names of one or more target groups, or the ARNs of one or more target groups.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.targetGroups.describeTargetGroups({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type TargetGroups.DescribeTargetGroupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.targetGroups.describeTargetGroups({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeTargetGroupsRequest](src/models/action-describe-target-groups-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.targetGroups.describeTargetGroups(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TargetGroups.DescribeTargetGroupsError](src/resources/target-groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.targetGroups.describeTargetGroups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TargetGroups.DescribeTargetGroupsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>modifyTargetGroup(request: TargetGroups.ModifyTargetGroupRequest, options?: RequestOptions): ApiPromise&lt;undefined, TargetGroups.ModifyTargetGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the health checks used when evaluating the health state of the targets in the specified target group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.targetGroups.modifyTargetGroup({ body2: { targetGroupArn: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type TargetGroups.ModifyTargetGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.targetGroups
  .modifyTargetGroup({ body2: { targetGroupArn: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionModifyTargetGroupRequest](src/models/action-modify-target-group-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.targetGroups.modifyTargetGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TargetGroups.ModifyTargetGroupError](src/resources/target-groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.targetGroups.modifyTargetGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TargetGroups.ModifyTargetGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Targets

> Source: [Targets](src/resources/targets.ts)

<details>
<summary><code>deregisterTargets(request: Targets.DeregisterTargetsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Targets.DeregisterTargetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deregisters the specified targets from the specified target group. After the targets are deregistered, they no longer receive traffic from the load balancer. The load balancer stops sending requests to targets that are deregistering, but uses connection draining to ensure that in-flight traffic completes on the existing connections. This deregistration delay is configured by default but can be updated for each target group. For more information, see the following: Deregistration delay in the Application Load Balancers User Guide Deregistration delay in the Network Load Balancers User Guide Deregistration delay in the Gateway Load Balancers User Guide Note: If the specified target does not exist, the action returns successfully.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.targets.deregisterTargets({
    body2: { targetGroupArn: "some example string", targets: [{ id: "some example string" }] },
  });
} catch (err) {
  // TODO: Handle 'err' of type Targets.DeregisterTargetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.targets
  .deregisterTargets({
    body2: { targetGroupArn: "some example string", targets: [{ id: "some example string" }] },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeregisterTargetsRequest](src/models/action-deregister-targets-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.targets.deregisterTargets(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Targets.DeregisterTargetsError](src/resources/targets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.targets.deregisterTargets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Targets.DeregisterTargetsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeTargetHealth2(request: Targets.DescribeTargetHealth2Request, options?: RequestOptions): ApiPromise&lt;undefined, Targets.DescribeTargetHealth2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the health of the specified targets or all of your targets.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.targets.describeTargetHealth2({ body2: { targetGroupArn: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Targets.DescribeTargetHealth2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.targets
  .describeTargetHealth2({ body2: { targetGroupArn: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeTargetHealthRequest](src/models/action-describe-target-health-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.targets.describeTargetHealth2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Targets.DescribeTargetHealth2Error](src/resources/targets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.targets.describeTargetHealth2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Targets.DescribeTargetHealth2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>registerTargets(request: Targets.RegisterTargetsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Targets.RegisterTargetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Registers the specified targets with the specified target group. If the target is an EC2 instance, it must be in the running state when you register it. By default, the load balancer routes requests to registered targets using the protocol and port for the target group. Alternatively, you can override the port for a target when you register it. You can register each EC2 instance or IP address with the same target group multiple times using different ports. For more information, see the following: Register targets for your Application Load Balancer Register targets for your Network Load Balancer Register targets for your Gateway Load Balancer

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.targets.registerTargets({
    body2: { targetGroupArn: "some example string", targets: [{ id: "some example string" }] },
  });
} catch (err) {
  // TODO: Handle 'err' of type Targets.RegisterTargetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.targets
  .registerTargets({
    body2: { targetGroupArn: "some example string", targets: [{ id: "some example string" }] },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionRegisterTargetsRequest](src/models/action-register-targets-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.targets.registerTargets(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Targets.RegisterTargetsError](src/resources/targets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.targets.registerTargets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Targets.RegisterTargetsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## TrustStoreApi

> Source: [TrustStoreApi](src/resources/trust-store-api.ts)

<details>
<summary><code>createTrustStore(request: TrustStoreApi.CreateTrustStoreRequest, options?: RequestOptions): ApiPromise&lt;undefined, TrustStoreApi.CreateTrustStoreError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a trust store. For more information, see Mutual TLS for Application Load Balancers.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.trustStoreApi.createTrustStore({
    body2: {
      name: "some example string",
      caCertificatesBundleS3Bucket: "some example string",
      caCertificatesBundleS3Key: "some example string",
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type TrustStoreApi.CreateTrustStoreError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.trustStoreApi
  .createTrustStore({
    body2: {
      name: "some example string",
      caCertificatesBundleS3Bucket: "some example string",
      caCertificatesBundleS3Key: "some example string",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionCreateTrustStoreRequest](src/models/action-create-trust-store-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.trustStoreApi.createTrustStore(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TrustStoreApi.CreateTrustStoreError](src/resources/trust-store-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.trustStoreApi.createTrustStore(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TrustStoreApi.CreateTrustStoreError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteTrustStore(request: TrustStoreApi.DeleteTrustStoreRequest, options?: RequestOptions): ApiPromise&lt;undefined, TrustStoreApi.DeleteTrustStoreError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a trust store.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.trustStoreApi.deleteTrustStore({ body2: { trustStoreArn: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type TrustStoreApi.DeleteTrustStoreError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.trustStoreApi
  .deleteTrustStore({ body2: { trustStoreArn: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeleteTrustStoreRequest](src/models/action-delete-trust-store-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.trustStoreApi.deleteTrustStore(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TrustStoreApi.DeleteTrustStoreError](src/resources/trust-store-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.trustStoreApi.deleteTrustStore(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TrustStoreApi.DeleteTrustStoreError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeTrustStores(request: TrustStoreApi.DescribeTrustStoresRequest, options?: RequestOptions): ApiPromise&lt;undefined, TrustStoreApi.DescribeTrustStoresError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes all trust stores for the specified account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.trustStoreApi.describeTrustStores({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type TrustStoreApi.DescribeTrustStoresError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.trustStoreApi.describeTrustStores({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeTrustStoresRequest](src/models/action-describe-trust-stores-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.trustStoreApi.describeTrustStores(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TrustStoreApi.DescribeTrustStoresError](src/resources/trust-store-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.trustStoreApi.describeTrustStores(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TrustStoreApi.DescribeTrustStoresError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>modifyTrustStore(request: TrustStoreApi.ModifyTrustStoreRequest, options?: RequestOptions): ApiPromise&lt;undefined, TrustStoreApi.ModifyTrustStoreError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update the ca certificate bundle for the specified trust store.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.trustStoreApi.modifyTrustStore({
    body2: {
      trustStoreArn: "some example string",
      caCertificatesBundleS3Bucket: "some example string",
      caCertificatesBundleS3Key: "some example string",
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type TrustStoreApi.ModifyTrustStoreError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.trustStoreApi
  .modifyTrustStore({
    body2: {
      trustStoreArn: "some example string",
      caCertificatesBundleS3Bucket: "some example string",
      caCertificatesBundleS3Key: "some example string",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionModifyTrustStoreRequest](src/models/action-modify-trust-store-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.trustStoreApi.modifyTrustStore(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TrustStoreApi.ModifyTrustStoreError](src/resources/trust-store-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.trustStoreApi.modifyTrustStore(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TrustStoreApi.ModifyTrustStoreError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## TrustStoreRevocationApi

> Source: [TrustStoreRevocationApi](src/resources/trust-store-revocation-api.ts)

<details>
<summary><code>addTrustStoreRevocations(request: TrustStoreRevocationApi.AddTrustStoreRevocationsRequest, options?: RequestOptions): ApiPromise&lt;undefined, TrustStoreRevocationApi.AddTrustStoreRevocationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds the specified revocation file to the specified trust store.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.trustStoreRevocationApi.addTrustStoreRevocations({
    body2: { trustStoreArn: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type TrustStoreRevocationApi.AddTrustStoreRevocationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.trustStoreRevocationApi
  .addTrustStoreRevocations({ body2: { trustStoreArn: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionAddTrustStoreRevocationsRequest](src/models/action-add-trust-store-revocations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.trustStoreRevocationApi.addTrustStoreRevocations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TrustStoreRevocationApi.AddTrustStoreRevocationsError](src/resources/trust-store-revocation-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.trustStoreRevocationApi.addTrustStoreRevocations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TrustStoreRevocationApi.AddTrustStoreRevocationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeTrustStoreRevocations(request: TrustStoreRevocationApi.DescribeTrustStoreRevocationsRequest, options?: RequestOptions): ApiPromise&lt;undefined, TrustStoreRevocationApi.DescribeTrustStoreRevocationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the revocation files in use by the specified trust store or revocation files.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.trustStoreRevocationApi.describeTrustStoreRevocations({
    body2: { trustStoreArn: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type TrustStoreRevocationApi.DescribeTrustStoreRevocationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.trustStoreRevocationApi
  .describeTrustStoreRevocations({ body2: { trustStoreArn: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeTrustStoreRevocationsRequest](src/models/action-describe-trust-store-revocations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.trustStoreRevocationApi.describeTrustStoreRevocations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TrustStoreRevocationApi.DescribeTrustStoreRevocationsError](src/resources/trust-store-revocation-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.trustStoreRevocationApi.describeTrustStoreRevocations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TrustStoreRevocationApi.DescribeTrustStoreRevocationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeTrustStoreRevocations(request: TrustStoreRevocationApi.RemoveTrustStoreRevocationsRequest, options?: RequestOptions): ApiPromise&lt;undefined, TrustStoreRevocationApi.RemoveTrustStoreRevocationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the specified revocation file from the specified trust store.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.trustStoreRevocationApi.removeTrustStoreRevocations({
    body2: { trustStoreArn: "some example string", revocationIds: [1] },
  });
} catch (err) {
  // TODO: Handle 'err' of type TrustStoreRevocationApi.RemoveTrustStoreRevocationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.trustStoreRevocationApi
  .removeTrustStoreRevocations({ body2: { trustStoreArn: "some example string", revocationIds: [1] } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionRemoveTrustStoreRevocationsRequest](src/models/action-remove-trust-store-revocations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.trustStoreRevocationApi.removeTrustStoreRevocations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TrustStoreRevocationApi.RemoveTrustStoreRevocationsError](src/resources/trust-store-revocation-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.trustStoreRevocationApi.removeTrustStoreRevocations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TrustStoreRevocationApi.RemoveTrustStoreRevocationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonElasticLoadBalancingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

