/**
 * TypeScript definitions for @dcmjs-org/media package
 * Generated from dcmjs source code analysis
 */

// Media module exports
export interface MediaModule {
    buildDicomDirDataset: any;
    writeDicomDir: any;
    MEDIA_STORAGE_DIRECTORY_SOP_CLASS_UID: string;
}

// Encapsulated module exports
export interface EncapsulatedModule {
    encapsulate: any;
    encapsulatedBase: any;
    encapsulatePdf: any;
    encapsulatedPdfBase: any;
    extractEncapsulatedPdf: any;
    ENCAPSULATED_PDF_SOP_CLASS_UID: string;
    PDF_MIME_TYPE: string;
    buildVideoDataset: any;
    videoBase: any;
    encapsulateVideo: any;
    extractEncapsulatedVideo: any;
    VIDEO_PHOTOGRAPHIC_SOP_CLASS_UID: string;
    DEFAULT_FRAGMENT_BYTES: number;
}

// Image module exports
export interface ImageModule {
    buildImageDataset: any;
    imageBase: any;
    derivedImageBase: any;
    SECONDARY_CAPTURE_SOP_CLASS_UID: string;
    parseJpegInfo: any;
    parseMp4Info: any;
    h264TransferSyntaxUID: any;
}

// Main media exports
export const media: MediaModule;
export const encapsulated: EncapsulatedModule;
export const image: ImageModule;
export const createVideoEventSource: any;

export interface MediaPackage {
    media: MediaModule;
    encapsulated: EncapsulatedModule;
    image: ImageModule;
    createVideoEventSource: any;
}

export default MediaPackage;