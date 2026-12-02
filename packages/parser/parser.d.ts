/**
 * TypeScript definitions for @dcmjs-org/parser package
 * Generated from dcmjs source code analysis
 */

// Parser module exports
export interface EventStreamListener {
    // Event stream listener interface
}

export const EVENT_STREAM_VOCABULARY: any;
export const CONTRACT_VERSION: string;
export function mergeFragmentsPerBotWindow(): void;

export class CollectorListener {
    // Collector listener implementation
}

export class NaturalizedListener {
    // Naturalized listener implementation
}

export function fromDataSet(dataset: any, options?: any): any;
export function emitEntry(entry: any): any;
export function fromNaturalized(naturalized: any): any;
export function fromDicomWebJson(json: any): any;
export function base64ToArrayBuffer(base64: string): ArrayBuffer;
export function createEventAsyncIterable(stream: any): AsyncIterable<any>;
export function fromPart10(buffer: ArrayBuffer, options?: any): any;
export function fromPart10Stream(stream: any, options?: any): any;
export function emitValues(values: any): any;
export function emitDecodedLeaf(leaf: any): any;

// Export all parser functions
export {
    EventStreamListener,
    CollectorListener,
    NaturalizedListener,
    fromDataSet,
    emitEntry,
    fromNaturalized,
    fromDicomWebJson,
    base64ToArrayBuffer,
    createEventAsyncIterable,
    fromPart10,
    fromPart10Stream,
    emitValues,
    emitDecodedLeaf
};