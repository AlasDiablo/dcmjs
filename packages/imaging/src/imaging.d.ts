// Type definitions for @dcmjs-org/imaging

/**
 * Build a full DICOM image instance from already-decoded pixels
 * 
 * @param decodedImage - the decoded pixels and geometry
 * @param options - build options
 * @returns naturalized dataset with _meta and _vrMap
 */
export function buildImageDataset(
    decodedImage: DecodedImage,
    options?: BuildImageOptions
): any;

/**
 * The default base of `buildImageDataset`: core instance defaults and the
 * Secondary Capture block
 */
export const imageBase: any;

/**
 * Secondary Capture identity, the default `ImageType` (ORIGINAL\PRIMARY),
 * the SC Equipment `ConversionType` (WSD, workstation), and the Image module
 * content date and time.
 */
export function secondaryCaptureImageBase(context: { date: string; time: string }): any;

/**
 * The SOP Class UID for Secondary Capture
 */
export const SECONDARY_CAPTURE_SOP_CLASS_UID: string;

/**
 * The attributes of an image that is derived from other images
 * 
 * @param derivedFrom - the source instance(s), at least one
 * @param options - build options
 * @returns the derived-image attributes
 */
export function derivedImageAttributes(
    derivedFrom: any | any[],
    options?: { lossy?: boolean | { method: string; ratio: number } }
): any;

/**
 * A base block that adds derivedImageAttributes to a composition
 * 
 * @param derivedFrom - the source instance(s), at least one
 * @param options - build options
 * @returns a base block
 */
export function derivedImageBase(
    derivedFrom: any | any[],
    options?: { lossy?: boolean | { method: string; ratio: number } }
): () => any;

/**
 * Read the JPEG frame header to recover geometry DICOM needs
 * 
 * @param bytes - JPEG file bytes (SOI onward)
 * @returns JPEG information
 */
export function parseJpegInfo(bytes: Uint8Array): JpegInfo;

/**
 * Map an AVC profile/level pair to the DICOM transfer syntax that carries it
 * 
 * @param profileIdc - H.264 profile idc
 * @param levelIdc - H.264 level idc (level times ten)
 * @returns DICOM transfer syntax UID or null
 */
export function h264TransferSyntaxUID(profileIdc: number, levelIdc: number): string | null;

// Interfaces and types

interface DecodedImage {
    pixels?: Uint8Array | Int8Array | Uint16Array | Int16Array;
    rows?: number;
    columns?: number;
    samplesPerPixel?: number;
    photometricInterpretation?: string;
    bitsAllocated?: number;
    bitsStored?: number;
    highBit?: number;
    pixelRepresentation?: number;
    planarConfiguration?: number;
    numberOfFrames?: number;
}

interface BuildImageOptions {
    baseDicom?: any;
    derivedFrom?: any | any[];
    lossy?: boolean | { method: string; ratio: number };
    encapsulated?: {
        transferSyntaxUID: string;
        frames: Array<Uint8Array | ArrayBuffer>;
    };
    instance?: any;
    dataLevel?: string;
    levels?: any;
    predecessor?: boolean;
    postProcess?: Function;
    overrides?: any;
}

interface JpegInfo {
    rows: number;
    columns: number;
    samplesPerPixel: number;
    bitsAllocated: number;
    bitsStored: number;
    photometricInterpretation: string | null;
    transferSyntaxUID: string | null;
    sofMarker: number;
}