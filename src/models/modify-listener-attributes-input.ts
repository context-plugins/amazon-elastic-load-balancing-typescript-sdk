import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { listenerAttributeSchema, type ListenerAttribute } from "./listener-attribute.js";

export type ModifyListenerAttributesInput = {
  /** The Amazon Resource Name (ARN) of the listener. */
  listenerArn: string;
  /** The listener attributes. */
  attributes: ListenerAttribute[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyListenerAttributesInputSchema: Schema<ModifyListenerAttributesInput> =
  s.object<ModifyListenerAttributesInput>(
    {
      listenerArn: s.string(),
      attributes: s.array(s.lazy(() => listenerAttributeSchema)),
      _keysMap: {
        listenerArn: "ListenerArn",
        attributes: "Attributes",
      },
    },
    { additionalProperties: s.json() },
  );
