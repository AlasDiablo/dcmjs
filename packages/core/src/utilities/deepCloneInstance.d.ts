import addAccessors from "./addAccessors.js";
import { copyPrivateAliases } from "./privateBlocks.js";
import { copyOverlayAliases } from "./overlaySequence.js";

/**
 * Deep clone of a naturalized instance, or of one naturalized value. It
 * handles only what naturalized data holds: plain objects, arrays, binary
 * (ArrayBuffer and typed arrays), and primitives. It is not a general clone:
 * a Map, Set, Date, or class instance does not survive.
 *
 * - The clone keeps the naturalized shape: a sequence with one item keeps
 *   `[0]`, `length` and the iterator (NAT-U-SQ-1), and a dataset level keeps
 *   its private aliases and the deletes of those aliases (NAT-U-HIST-6).
 * - Binary values are shared, not copied, unless `copyBinary` is set: pixel
 *   data and documents can be large enough that a copy runs out of memory.
 * - A promise (any thenable) gives a new promise for the clone of its value.
 * - A function is wrapped: `deepCloneInstance(fn)` returns a function that
 *   passes all its arguments to `fn` and returns the clone of the result, so
 *   a base block can return a fresh clone on each call. The wrapper keeps
 *   `fn.items` (see `combineBases`).
 *
 * For example, `createInstance({ instance: deepCloneInstance(source) })`
 * gives a result whose sequences are independent of `source`.
 *
 * @param {*} value - a naturalized instance or value, a promise, or a function
 * @param {Object} [options]
 * @param {boolean} [options.copyBinary=false] - copy ArrayBuffers and views
 * @returns {*} the clone
 */
export function deepCloneInstance(value: any, options?: { copyBinary?: boolean }): any;