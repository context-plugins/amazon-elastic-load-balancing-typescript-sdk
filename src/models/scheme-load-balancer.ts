import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The nodes of an Internet-facing load balancer have public IP addresses. The DNS name of an
 * Internet-facing load balancer is publicly resolvable to the public IP addresses of the nodes.
 * Therefore, Internet-facing load balancers can route requests from clients over the internet. The
 * nodes of an internal load balancer have only private IP addresses. The DNS name of an internal
 * load balancer is publicly resolvable to the private IP addresses of the nodes. Therefore,
 * internal load balancers can route requests only from clients with access to the VPC for the load
 * balancer.
 */
export const SchemeLoadBalancer = {
  InternetFacing: "internet-facing",
  Internal: "internal",
} as const;
export type SchemeLoadBalancer = (typeof SchemeLoadBalancer)[keyof typeof SchemeLoadBalancer] | (string & {});

export const schemeLoadBalancerSchema: EnumSchema<SchemeLoadBalancer> =
  s.enumOf<SchemeLoadBalancer>(SchemeLoadBalancer);
