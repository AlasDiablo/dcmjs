/** A Uint8Array over the bytes of data, or undefined when data has no bytes. */
export function asBytes(data: ArrayBuffer | ArrayBufferView): Uint8Array | undefined;

/**
 * Reverses the bytes of each word of data, in place: Explicit VR Big Endian
 * to the little endian in-memory form (PS3.5 Section 7.3), or back.
 * @param {ArrayBuffer|ArrayBufferView} data
 * @param {number} wordWidth bytes per word; 1 changes nothing
 * @returns data
 */
export function swapBytes(data: ArrayBuffer | ArrayBufferView, wordWidth: number): any;

/**
 * {@link swapBytes} on a copy. Gives data itself when there is nothing to
 * swap, so the caller must not modify the result.
 */
export function swappedCopy(data: ArrayBuffer | ArrayBufferView, wordWidth: number): any;