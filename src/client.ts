import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { ListenerCertificate } from "./resources/listener-certificate.js";
import { Listeners } from "./resources/listeners.js";
import { LoadBalancerPolicy } from "./resources/load-balancer-policy.js";
import { LoadBalancers } from "./resources/load-balancers.js";
import { Operations } from "./resources/operations.js";
import { Rules } from "./resources/rules.js";
import { TagApi } from "./resources/tag-api.js";
import { TargetGroups } from "./resources/target-groups.js";
import { Targets } from "./resources/targets.js";
import { TrustStoreApi } from "./resources/trust-store-api.js";
import { TrustStoreRevocationApi } from "./resources/trust-store-revocation-api.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for Elastic Load Balancing. 3 operation(s).
 */
export class AmazonElasticLoadBalancingClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #listenerCertificate?: ListenerCertificate;
  #listeners?: Listeners;
  #loadBalancerPolicy?: LoadBalancerPolicy;
  #loadBalancers?: LoadBalancers;
  #operations?: Operations;
  #rules?: Rules;
  #tagApi?: TagApi;
  #targetGroups?: TargetGroups;
  #targets?: Targets;
  #trustStoreApi?: TrustStoreApi;
  #trustStoreRevocationApi?: TrustStoreRevocationApi;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_ELASTIC_LOAD_BALANCING_LOG"),
      defaultHeaders: [
        {
          name: "User-Agent",
          value: "AmazonElasticLoadBalancingClient/0.1.0 TypeScript",
          schema: s.string(),
        },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get listenerCertificate(): ListenerCertificate {
    return (this.#listenerCertificate ??= new ListenerCertificate(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get listeners(): Listeners {
    return (this.#listeners ??= new Listeners(this.#rawClient, this.#servers, this.#auth));
  }

  get loadBalancerPolicy(): LoadBalancerPolicy {
    return (this.#loadBalancerPolicy ??= new LoadBalancerPolicy(this.#rawClient, this.#servers, this.#auth));
  }

  get loadBalancers(): LoadBalancers {
    return (this.#loadBalancers ??= new LoadBalancers(this.#rawClient, this.#servers, this.#auth));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get rules(): Rules {
    return (this.#rules ??= new Rules(this.#rawClient, this.#servers, this.#auth));
  }

  get tagApi(): TagApi {
    return (this.#tagApi ??= new TagApi(this.#rawClient, this.#servers, this.#auth));
  }

  get targetGroups(): TargetGroups {
    return (this.#targetGroups ??= new TargetGroups(this.#rawClient, this.#servers, this.#auth));
  }

  get targets(): Targets {
    return (this.#targets ??= new Targets(this.#rawClient, this.#servers, this.#auth));
  }

  get trustStoreApi(): TrustStoreApi {
    return (this.#trustStoreApi ??= new TrustStoreApi(this.#rawClient, this.#servers, this.#auth));
  }

  get trustStoreRevocationApi(): TrustStoreRevocationApi {
    return (this.#trustStoreRevocationApi ??= new TrustStoreRevocationApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }
}
