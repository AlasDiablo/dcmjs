/** True when a binary value holds no bytes: no fragment, or only fragments of
 * zero length (a Part 10 reader gives one empty fragment for an empty
 * element). Such a value naturalizes to null (NAT-U-BIN-1).
 */
export function isEmptyBinary(fragments: any[]): boolean;

/** True for bytes: an ArrayBuffer, a SharedArrayBuffer, or a view. */
export function isBinaryData(v: any): boolean;

/**
 * Checks the `binaryAs` naturalize option and gives its value.
 *
 * @param {string} [binaryAs="ArrayBuffer"]
 * @returns {"ArrayBuffer"|"Uint8Array"}
 */
export function checkBinaryAs(binaryAs?: string): "ArrayBuffer" | "Uint8Array";

/**
 * One fragment or frame of a binary value in the naturalized form
 * (NAT-U-BIN in docs/specs/naturalized-dataset.md).
 *
 * - "ArrayBuffer" (the default): an ArrayBuffer. A view that covers its whole
 *   buffer gives that buffer; any other view is copied to its own buffer.
 * - "Uint8Array": a Uint8Array over the same bytes, never a copy.
 *
 * Anything that is not an ArrayBuffer or a view, for example a
 * `{ BulkDataURI }` reference, is returned unchanged.
 */
export function naturalBinaryFragment(fragment: any, binaryAs?: string): any;