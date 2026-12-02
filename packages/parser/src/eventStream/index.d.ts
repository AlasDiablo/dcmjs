/**
 * Type definitions for @dcmjs-org/parser event stream utilities
 */

// EventStreamListener types and interfaces

export interface EventStreamVocabulary {
    startDataSet: () => void;
    endDataSet: () => void;
    startFileMetaInformation: () => void;
    endFileMetaInformation: () => void;
    startElement: (tag: string, info?: { vr?: string; length?: number }) => void;
    endElement: () => void;
    startSequence: (tag: string, info?: { vr?: string; length?: number }) => void;
    endSequence: () => void;
    startItem: (info?: { length?: number }) => void;
    endItem: () => void;
    value: (v: any, opts?: { index?: number; rawValue?: string }) => void;
    bulkDataReference: (ref: { uri: string }) => void;
    startBinary: (info?: { encapsulated?: boolean; basicOffsetTable?: number[] }) => void;
    binaryFragment: (chunk: ArrayBuffer | Uint8Array) => void;
    endBinary: () => void;
}

export const EVENT_STREAM_VOCABULARY: string[];
export const CONTRACT_VERSION: string;

export interface Filter {
    [methodName: string]: (next: Function, ...args: any[]) => any;
}

export class EventStreamListener implements EventStreamVocabulary {
    constructor(...filters: Filter[]);
    setDrain(fn: (() => Promise<void>) | null): void;
    awaitDrain(): Promise<void>;
    
    // Base implementations (no-op)
    _baseStartDataSet(): void;
    _baseEndDataSet(): void;
    _baseStartFileMetaInformation(): void;
    _baseEndFileMetaInformation(): void;
    _baseStartElement(tag: string, info?: { vr?: string; length?: number }): void;
    _baseEndElement(): void;
    _baseStartSequence(tag: string, info?: { vr?: string; length?: number }): void;
    _baseEndSequence(): void;
    _baseStartItem(info?: { length?: number }): void;
    _baseEndItem(): void;
    _baseValue(v: any, opts?: { index?: number; rawValue?: string }): void;
    _baseBulkDataReference(ref: { uri: string }): void;
    _baseStartBinary(info?: { encapsulated?: boolean; basicOffsetTable?: number[] }): void;
    _baseBinaryFragment(chunk: ArrayBuffer | Uint8Array): void;
    _baseEndBinary(): void;
}

// CollectorListener
export class CollectorListener extends EventStreamListener {
    result: { meta: any; dict: any };
    constructor(...filters: Filter[]);
}

// NaturalizedListener
export interface NaturalizedListenerOptions {
    cardinalityViolationPolicy?: "preserve" | "discardExtra" | "warnAndPreserve" | "warnAndDiscardExtra" | "recordAndPreserve" | "recordAndDiscardExtra" | "throw";
    binaryAs?: "ArrayBuffer" | "Uint8Array";
}

export class NaturalizedListener extends EventStreamListener {
    result: any;
    meta: any;
    violations: any[];
    constructor(options?: NaturalizedListenerOptions, ...filters: Filter[]);
}

// fromDataSet
export interface DataSet {
    meta?: any;
    dict?: any;
}

export async function fromDataSet(dataset: DataSet, listener: EventStreamListener): Promise<void>;
export function emitEntry(listener: EventStreamListener, tag: string, entry: any): void;

// fromDicomWebJson
export async function fromDicomWebJson(json: any, listener: EventStreamListener): Promise<void>;
export function base64ToArrayBuffer(b64: string): ArrayBuffer;

// fromPart10
export async function fromPart10(buffer: ArrayBuffer | ArrayBufferView, listener: EventStreamListener, options?: any): Promise<void>;

// fromPart10Stream
export async function fromPart10Stream(stream: Uint8Array | Iterable<Uint8Array>, listener: EventStreamListener, options?: any): Promise<void>;

// asyncIterator
export function createEventAsyncIterable(listener: EventStreamListener): AsyncIterable<any>;

// emit utilities
export function emitValues(listener: EventStreamListener, values: any[], opts?: { index?: number }): void;
export function emitDecodedLeaf(listener: EventStreamListener, value: any, vr: string, opts?: { index?: number; rawValue?: string }): void;

// Utility functions
export function mergeFragmentsPerBotWindow(fragments: (ArrayBuffer | Uint8Array)[], basicOffsetTable: number[]): (ArrayBuffer | Uint8Array)[];