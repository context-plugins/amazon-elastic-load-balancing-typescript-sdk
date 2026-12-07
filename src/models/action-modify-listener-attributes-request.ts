import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { listenerAttributeSchema, type ListenerAttribute } from "./listener-attribute.js";

export type ActionModifyListenerAttributesRequest = {
  /** @default "ModifyListenerAttributes" */
  action?: "ModifyListenerAttributes";
  /** @default "2015-12-01" */
  version?: "2015-12-01";
  /** The Amazon Resource Name (ARN) of the listener. */
  listenerArn: string;
  /** The listener attributes. */
  attributes: ListenerAttribute[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyListenerAttributesRequestSchema: Schema<ActionModifyListenerAttributesRequest> =
  s.object<ActionModifyListenerAttributesRequest>(
    {
      action: s.defaulted(s.literal("ModifyListenerAttributes"), "ModifyListenerAttributes"),
      version: s.defaulted(s.literal("2015-12-01"), "2015-12-01"),
      listenerArn: s.string(),
      attributes: s.array(s.lazy(() => listenerAttributeSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        listenerArn: "ListenerArn",
        attributes: "Attributes",
      },
    },
    { additionalProperties: s.json() },
  );
