import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FixedResponseActionConfig = {
  /** The message. */
  messageBody?: string;
  /** The HTTP response code (2XX, 4XX, or 5XX). */
  statusCode: string;
  /**
   * The content type. Valid Values: text/plain | text/css | text/html | application/javascript |
   * application/json
   */
  contentType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fixedResponseActionConfigSchema: Schema<FixedResponseActionConfig> =
  s.object<FixedResponseActionConfig>(
    {
      messageBody: s.optional(s.string()),
      statusCode: s.string(),
      contentType: s.optional(s.string()),
      _keysMap: {
        messageBody: "MessageBody",
        statusCode: "StatusCode",
        contentType: "ContentType",
      },
    },
    { additionalProperties: s.json() },
  );
