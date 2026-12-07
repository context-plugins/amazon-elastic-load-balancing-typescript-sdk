import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusCodeSchema, type StatusCode } from "./status-code.js";

export type RedirectActionConfig = {
  /**
   * The protocol. You can specify HTTP, HTTPS, or #{protocol}. You can redirect HTTP to HTTP, HTTP
   * to HTTPS, and HTTPS to HTTPS. You can't redirect HTTPS to HTTP.
   */
  protocol?: string;
  /** The port. You can specify a value from 1 to 65535 or #{port}. */
  port?: string;
  /** The hostname. This component is not percent-encoded. The hostname can contain #{host}. */
  host?: string;
  /**
   * The absolute path, starting with the leading "/". This component is not percent-encoded. The
   * path can contain #{host}, #{path}, and #{port}.
   */
  path?: string;
  /**
   * The query parameters, URL-encoded when necessary, but not percent-encoded. Do not include the
   * leading "?", as it is automatically added. You can specify any of the reserved keywords.
   */
  query?: string;
  /**
   * The HTTP redirect code. The redirect is either permanent (HTTP 301) or temporary (HTTP 302).
   */
  statusCode: StatusCode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const redirectActionConfigSchema: Schema<RedirectActionConfig> = s.object<RedirectActionConfig>(
  {
    protocol: s.optional(s.string()),
    port: s.optional(s.string()),
    host: s.optional(s.string()),
    path: s.optional(s.string()),
    query: s.optional(s.string()),
    statusCode: statusCodeSchema,
    _keysMap: {
      protocol: "Protocol",
      port: "Port",
      host: "Host",
      path: "Path",
      query: "Query",
      statusCode: "StatusCode",
    },
  },
  { additionalProperties: s.json() },
);
