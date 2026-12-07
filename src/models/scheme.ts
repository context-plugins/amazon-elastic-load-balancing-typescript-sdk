import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The nodes of an Internet-facing load balancer have public IP addresses. The DNS name of an
 * Internet-facing load balancer is publicly resolvable to the public IP addresses of the nodes.
 * Therefore, Internet-facing load balancers can route requests from clients over the internet. The
 * nodes of an internal load balancer have only private IP addresses. The DNS name of an internal
 * load balancer is publicly resolvable to the private IP addresses of the nodes. Therefore,
 * internal load balancers can route requests only from clients with access to the VPC for the load
 * balancer. The default is an Internet
 */
export const Scheme = {
  InternetFacing: "internet-facing",
  Internal: "internal",
} as const;
export type Scheme = (typeof Scheme)[keyof typeof Scheme] | (string & {});

export const schemeSchema: EnumSchema<Scheme> = s.enumOf<Scheme>(Scheme);
