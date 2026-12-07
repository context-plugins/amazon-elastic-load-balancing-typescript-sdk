import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Matcher = {
  /**
   * For Application Load Balancers, you can specify values between 200 and 499, with the default
   * value being 200. You can specify multiple values (for example, "200,202") or a range of values
   * (for example, "200-299"). For Network Load Balancers, you can specify values between 200 and
   * 599, with the default value being 200-399. You can specify multiple values (for example,
   * "200,202") or a range of values (for example, "200-299"). For Gateway Load Balancers, this must
   * be "200–399". Note that when using shorthand syntax, some values such as commas need to be
   * escaped.
   */
  httpCode?: string;
  /**
   * You can specify values between 0 and 99. You can specify multiple values (for example, "0,1")
   * or a range of values (for example, "0-5"). The default value is 12.
   */
  grpcCode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const matcherSchema: Schema<Matcher> = s.object<Matcher>(
  {
    httpCode: s.optional(s.string()),
    grpcCode: s.optional(s.string()),
    _keysMap: {
      httpCode: "HttpCode",
      grpcCode: "GrpcCode",
    },
  },
  { additionalProperties: s.json() },
);
