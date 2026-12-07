import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { listenerSchema, type Listener } from "./listener.js";

export type DescribeListenersOutput = {
  /** Information about the listeners. */
  listeners?: Listener[];
  /**
   * If there are additional results, this is the marker for the next set of results. Otherwise,
   * this is null.
   */
  nextMarker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeListenersOutputSchema: Schema<DescribeListenersOutput> =
  s.object<DescribeListenersOutput>(
    {
      listeners: s.optional(s.array(s.lazy(() => listenerSchema))),
      nextMarker: s.optional(s.string()),
      _keysMap: {
        listeners: "Listeners",
        nextMarker: "NextMarker",
      },
    },
    { additionalProperties: s.json() },
  );
