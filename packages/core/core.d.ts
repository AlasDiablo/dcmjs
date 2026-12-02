/**
 * TypeScript definitions for @dcmjs-org/core package
 * Generated from dcmjs source code analysis
 */

// Core types and interfaces

export class Tag {
    constructor(value: number);
    value: number;
    
    toString(): string;
    toCleanString(): string;
    is(t: number): boolean;
    isInstruction(): boolean;
    group(): number;
    element(): number;
    isPixelDataTag(): boolean;
    isPrivateCreator(): boolean;
    isMetaInformation(): boolean;
    isPrivateValue(): boolean;
    
    static fromString(str: string): Tag;
    static fromPString(str: string): Tag;
    static fromNumbers(group: number, element: number): Tag;
    static readTag(stream: any): Tag;
    static getNextSequenceItemData(stream: any): ArrayBuffer | null;
}

export class ValueRepresentation {
    type: string;
    
    writeBytes(stream: any, values: any, syntax?: string, isEncapsulated?: boolean, options?: any): number;
    isLength32(): boolean;
    static createByTypeString(type: string): ValueRepresentation;
    static setTagClass(tagClass: typeof Tag): void;
}

export class BufferStream {
    size: number;
    offset: number;
    
    readUint16(): number;
    readUint32(): number;
    getBuffer(start: number, end: number): ArrayBuffer;
    increment(offset: number): void;
    setEndian(isLittleEndian: boolean): void;
    isLittleEndian: boolean;
}

export class ReadBufferStream extends BufferStream {
    readUint16(): number;
    readUint32(): number;
    getBuffer(start: number, end: number): ArrayBuffer;
    increment(offset: number): void;
    setEndian(isLittleEndian: boolean): void;
}

export class WriteBufferStream extends BufferStream {
    writeUint16(value: number): void;
    writeUint32(value: number): void;
    writeAsciiString(str: string): void;
    concat(stream: WriteBufferStream): void;
}

export class DeflatedReadBufferStream extends ReadBufferStream {
    // Additional methods for deflated streams
}

export class DicomMetaDictionary {
    static add(dictionary: any, key: string, value: any): void;
    static get(key: string): any;
    static set(key: string, value: any): void;
    static delete(key: string): void;
    static has(key: string): boolean;
    static keys(): string[];
    static values(): any[];
    static entries(): [string, any][];
}

// Export all the core functions and utilities
export function registerPrivatesModule(module: any): void;
export function registerTag(tag: string | number, name: string, vr: string): void;
export function lookupRegisteredTagByName(name: string): any;
export function dictionary(): any;
export function lookupTagHex(hex: string): any;
export function lookupTagRangeHex(hex: string): any;
export function getAllStandardTagEntries(): any[];
export function lookupPrivateTag(hex: string): any;
export function resolveCharsetDecoder(encoding: string): any;
export class Iso2022Decoder {
    decode(buffer: ArrayBuffer): string;
}
export const PN_DELIMITER_BYTES: number[];
export function createDecoder(encoding: string): (buffer: ArrayBuffer) => string;
export function createLatin1Decoder(): (buffer: ArrayBuffer) => string;
export function registerCharacterSet(characterSet: string, encoder: any, decoder: any): void;
export function lookupCharacterSet(characterSet: string): any;
export function createCharacterSetEncoder(characterSet: string): any;
export function normalizeCharacterSetTerm(term: string): string;
export function normalizeSyntax(syntax: string): string;
export function writeDataSet(dataSet: any, stream: WriteBufferStream, syntax: string, options?: any): void;
export function writeTagObject(tag: Tag, vr: ValueRepresentation, values: any, stream: WriteBufferStream, syntax: string, options?: any): number;
export function getTagWriteValues(tag: Tag, values: any, syntax: string): any[];
export function writePart10(dicomDict: DicomDict, options?: { allowInvalidVRLength?: boolean }): ArrayBuffer;
export function toFloat(value: any): number;
export function toInt(value: any): number;
export function swapBytes(buffer: ArrayBuffer, bytesPerElement: number): ArrayBuffer;
export function swappedCopy(buffer: ArrayBuffer, bytesPerElement: number): ArrayBuffer;
export function deepEqual(a: any, b: any): boolean;
export function toStringFirst(values: any[]): string;
export function toFloatFirst(values: any[]): number;
export const MODALITY_DISPLAY: { [key: string]: string };
export function encodeBase64(buffer: ArrayBuffer): string;
export function base64ToArrayBuffer(base64: string): ArrayBuffer;
export function deepCloneInstance(instance: any): any;
export function frameDataset(dataset: any, frameNumber: number): any;
export function addAccessors(instance: any): void;
export function isMultiVM(values: any): boolean;
export function valueLength(values: any): number;
export function binaryValue(value: any): any;
export function sequenceValue(value: any): any;
export function simpleValue(value: any): any;
export const BINARY_VRS: string[];
export function checkBinaryAs(value: any, expectedType: string): boolean;
export function isBinaryData(value: any): boolean;
export function isEmptyBinary(value: any): boolean;
export function naturalBinaryFragment(value: any): any;
export function isUnSequenceValue(value: any): boolean;
export function isItemDictLike(value: any): boolean;
export function isPrivateTag(tag: Tag): boolean;
export function placePrivateElements(dataset: any, privateBlocks: any[]): void;
export function definePrivateAliases(dataset: any, alias: string, tag: string | number): void;
export function expandPrivateBlocks(dataset: any): void;
export function isHexTag(tag: string): boolean;
export function registeredTagEntry(tag: string | number): any;
export function privateAliasTarget(alias: string): string;
export function privateBlockKey(group: number, creator: string): string;
export function findPrivateBlock(dict: any, groupOrKey: number | string, creator?: string): any;
export function reservePrivateBlock(dict: any, groupOrKey: number | string, creator?: string): any;
export function recordVr(vr: string): void;
export const OVERLAY_SEQUENCE: string;
export function overlayItem(overlay: any): any;
export function placeOverlayItems(dataset: any, overlays: any[]): void;
export function defineOverlayAliases(dataset: any, alias: string): void;
export function toPersonNameValue(value: any): string;
export function definePersonNameAccessor(dataset: any, tag: string | number): void;
export function setVr(dataset: any, tag: string | number, vr: string): void;
export function setAttribute(dataset: any, tag: string | number, value: any): void;
export function setPersonName(dataset: any, tag: string | number, value: any): void;
export class DicomMetadataListener {
    constructor();
    onTag(tag: Tag, value: any): void;
    onSequence(tag: Tag, items: any[]): void;
}
export function createInformationFilter(filter: any): any;
export const patientTags: string[];
export const studyTags: string[];
export const seriesTags: string[];
export const patientStudyTags: string[];
export function copyAttributesByLevel(dataset: any, level: string, source: any): void;
export function extendDataLevels(dataset: any): void;
export function dataLevelIndex(level: string): number;
export const DATA_LEVELS: string[];
export function createInstance(base: any, options?: any): any;
export function combineBases(bases: any[]): any;
export function resolveBase(base: any, level: string): any;
export function patientBase(): any;
export function studyBase(): any;
export function seriesBase(): any;
export function instanceBase(): any;
export function equipmentBase(): any;
export function predecessorBase(): any;
export function hierarchicalReferences(): any;
export function defaultInstanceBase(): any;
export function nextSeriesNumberBase(): any;
export function removeUndefinedAttributes(dataset: any): void;

// Constants
export const SopClasses: { [key: string]: string };
export function registerSopClass(sopClassUid: string, name: string): void;
export function sopClassName(sopClassUid: string): string;
export const Vrs: { [key: string]: string };
export function registerVr(vr: string, options?: any): void;

// Export all constants
export * from "./constants/dicom";