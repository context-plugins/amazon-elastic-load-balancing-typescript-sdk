import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { listenerSchema, type Listener } from "./listener.js";

export type CreateListenerOutput = {
  /** Information about the listener. */
  listeners?: Listener[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createListenerOutputSchema: Schema<CreateListenerOutput> = s.object<CreateListenerOutput>(
  {
    listeners: s.optional(s.array(s.lazy(() => listenerSchema))),
    _keysMap: {
      listeners: "Listeners",
    },
  },
  { additionalProperties: s.json() },
);
