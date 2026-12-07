import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { listenerSchema, type Listener } from "./listener.js";

export type ModifyListenerOutput = {
  /** Information about the modified listener. */
  listeners?: Listener[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyListenerOutputSchema: Schema<ModifyListenerOutput> = s.object<ModifyListenerOutput>(
  {
    listeners: s.optional(s.array(s.lazy(() => listenerSchema))),
    _keysMap: {
      listeners: "Listeners",
    },
  },
  { additionalProperties: s.json() },
);
