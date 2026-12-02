/**
 * Type definitions for fromDicomWebJson.js
 */

import { EventStreamListener } from "./EventStreamListener";

export async function fromDicomWebJson(json: any, listener: EventStreamListener): Promise<void>;
export function base64ToArrayBuffer(b64: string): ArrayBuffer;