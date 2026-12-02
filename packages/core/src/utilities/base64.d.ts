// Base64 for binary values (DICOM JSON InlineBinary, FHIR attachment data),
// in Node and in the browser.

/**
 * Encode bytes as a base64 string. Uses the native
 * `Uint8Array.prototype.toBase64` when present, else Node's Buffer, else
 * btoa over chunks that stay under the argument-length limit.
 *
 * @param {ArrayBuffer|ArrayBufferView} bytes
 * @returns {string}
 */
export function encodeBase64(bytes: ArrayBuffer | ArrayBufferView): string;

/**
 * Decode a base64 string into an exact ArrayBuffer. Uses the native
 * `Uint8Array.fromBase64` when present, else Node's Buffer, else atob.
 *
 * @param {string} b64
 * @returns {ArrayBuffer}
 */
export function base64ToArrayBuffer(b64: string): ArrayBuffer;