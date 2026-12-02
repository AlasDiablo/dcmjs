/**
 * Type definitions for EventStreamListener.js
 */

export const EVENT_STREAM_VOCABULARY: string[];
export const CONTRACT_VERSION: string;

export interface Filter {
    [methodName: string]: (next: Function, ...args: any[]) => any;
}

export class EventStreamListener {
    constructor(...filters: Filter[]);
    setDrain(fn: (() => Promise<void>) | null): void;
    awaitDrain(): Promise<void>;
    
    // Vocabulary methods
    startDataSet(options?: { transferSyntaxUID?: string }): void;
    endDataSet(): void;
    startFileMetaInformation(): void;
    endFileMetaInformation(): void;
    startElement(tag: string, info?: { vr?: string; length?: number }): void;
    endElement(): void;
    startSequence(tag: string, info?: { vr?: string; length?: number }): void;
    endSequence(): void;
    startItem(info?: { length?: number }): void;
    endItem(): void;
    value(v: any, opts?: { index?: number; rawValue?: string }): void;
    bulkDataReference(ref: { uri: string }): void;
    startBinary(info?: { encapsulated?: boolean; basicOffsetTable?: number[] }): void;
    binaryFragment(chunk: ArrayBuffer | Uint8Array): void;
    endBinary(): void;
    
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

export function mergeFragmentsPerBotWindow(fragments: (ArrayBuffer | Uint8Array)[], basicOffsetTable: number[]): (ArrayBuffer | Uint8Array)[];