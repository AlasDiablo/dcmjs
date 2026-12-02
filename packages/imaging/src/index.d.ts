// Type definitions for @dcmjs-org/imaging
// Project: https://github.com/dcmjs-org/dcmjs
// Definitions by: dcmjs contributors

/**
 * The attributes that mark an image as derived from other images, and the
 * base block that adds them to a composition.
 */
export interface DerivedImageAttributes {
  /** The ImageType attribute for derived images */
  ImageType: string[];
  /** The SourceImageSequence containing references to source images */
  SourceImageSequence: Array<{
    ReferencedSOPClassUID: string;
    ReferencedSOPInstanceUID: string;
  }>;
  /** Lossy image compression flag */
  LossyImageCompression: '00' | '01';
  /** Lossy image compression method */
  LossyImageCompressionMethod?: string | string[];
  /** Lossy image compression ratio */
  LossyImageCompressionRatio?: number | number[];
}

/**
 * Decoded image data structure
 */
export interface DecodedImage {
  /** The decoded pixel data */
  pixels?: Uint8Array | Int8Array | Uint16Array | Int16Array;
  /** Rows of the image */
  rows?: number;
  /** Columns of the image */
  columns?: number;
  /** Samples per pixel */
  samplesPerPixel?: number;
  /** Photometric interpretation */
  photometricInterpretation?: string;
  /** Bits allocated */
  bitsAllocated?: number;
  /** Bits stored */
  bitsStored?: number;
  /** High bit */
  highBit?: number;
  /** Pixel representation */
  pixelRepresentation?: number;
  /** Planar configuration */
  planarConfiguration?: number;
  /** Number of frames */
  numberOfFrames?: number;
}

/**
 * Options for building image dataset
 */
export interface BuildImageOptions {
  /** Base DICOM dataset */
  baseDicom?: any;
  /** Source image(s) that the image is derived from */
  derivedFrom?: object | object[];
  /** Lossy compression flag or details */
  lossy?: boolean | { method: string; ratio: number };
  /** Encapsulated pixel data */
  encapsulated?: {
    transferSyntaxUID: string;
    frames: Array<ArrayBuffer | Uint8Array>;
  };
}

/**
 * JPEG information structure
 */
export interface JpegInfo {
  /** Rows of the image */
  rows: number;
  /** Columns of the image */
  columns: number;
  /** Samples per pixel */
  samplesPerPixel: number;
  /** Bits allocated */
  bitsAllocated: number;
  /** Bits stored */
  bitsStored: number;
  /** Photometric interpretation */
  photometricInterpretation: string | null;
  /** Transfer syntax UID */
  transferSyntaxUID: string | null;
  /** SOF marker */
  sofMarker: number;
}

/**
 * Build a naturalized DICOM image dataset from decoded pixels with createInstance,
 * then set the pixel data.
 *
 * @param decodedImage - The decoded pixels and geometry
 * @param options - The build options
 * @returns Naturalized dataset with _meta and _vrMap
 */
export function buildImageDataset(
  decodedImage?: DecodedImage,
  options?: BuildImageOptions
): any;

/**
 * The attributes of an image that is derived from other images.
 *
 * @param derivedFrom - The source instance(s), at least one
 * @param options - Options for the derivation
 * @returns The derived-image attributes
 */
export function derivedImageAttributes(
  derivedFrom: object | object[],
  options?: { lossy?: boolean | { method: string; ratio: number } }
): DerivedImageAttributes;

/**
 * A base block that adds derivedImageAttributes to a composition.
 *
 * @param derivedFrom - The source instance(s), at least one
 * @param options - Options for the derivation
 * @returns A base block function
 */
export function derivedImageBase(
  derivedFrom: object | object[],
  options?: { lossy?: boolean | { method: string; ratio: number } }
): () => DerivedImageAttributes;

/**
 * Read the JPEG frame header.
 *
 * @param bytes - JPEG file bytes (SOI onward)
 * @returns JPEG information
 * @throws on non-JPEG input or a missing frame header
 */
export function parseJpegInfo(bytes: Uint8Array): JpegInfo;

/**
 * Map an AVC profile/level pair to the DICOM transfer syntax that carries it.
 *
 * @param profileIdc - AVC profile identifier
 * @param levelIdc - AVC level identifier
 * @returns Transfer syntax UID or null
 */
export function h264TransferSyntaxUID(profileIdc: number, levelIdc: number): string | null;

/**
 * The default base of buildImageDataset
 */
export const imageBase: any;

/**
 * Secondary Capture identity base
 */
export function secondaryCaptureImageBase(context: { date: string; time: string }): any;

/**
 * Secondary capture SOP class UID
 */
export const SECONDARY_CAPTURE_SOP_CLASS_UID: string;