// Type definitions for @dcmjs-org/media

// Re-exported types from @dcmjs-org/imaging
import type { 
  DecodedImage, 
  BuildImageOptions, 
  JpegInfo 
} from "@dcmjs-org/imaging/src/imaging.d.ts";

// Re-exported types from @dcmjs-org/encapsulated
import type { 
  EncapsulatedDocumentBase,
  EncapsulatedPdfBase
} from "@dcmjs-org/encapsulated/src/index.d.ts";

// Re-exported types from @dcmjs-org/dicomdir
import type { 
  DicomDirDataset,
  DicomDirOptions
} from "@dcmjs-org/dicomdir/src/dicomdir.d.ts";

// Media storage (PS3.10): the DICOMDIR builder — dcmjs v2's `media` namespace.
export const media: {
    buildDicomDirDataset(
        fileSet: any,
        options?: DicomDirOptions
    ): DicomDirDataset;
    
    writeDicomDir(
        dataset: DicomDirDataset,
        options?: { 
            writeByteRange?: boolean; 
            writeInstanceSize?: boolean;
        }
    ): Uint8Array;
    
    MEDIA_STORAGE_DIRECTORY_SOP_CLASS_UID: string;
};

// Encapsulated payloads (documents and video, in and out) — v2's `encapsulated`.
export const encapsulated: {
    // From @dcmjs-org/encapsulated
    encapsulate(
        bytes: Uint8Array,
        options?: { 
            mimeType?: string; 
            sopClassUid?: string;
        }
    ): any;
    
    encapsulatedBase: EncapsulatedDocumentBase;
    
    encapsulatePdf(
        pdfBytes: Uint8Array,
        options?: { 
            pdfName?: string;
        }
    ): any;
    
    encapsulatedPdfBase: EncapsulatedPdfBase;
    
    extractEncapsulatedPdf(dataset: any): Uint8Array | null;
    
    ENCAPSULATED_PDF_SOP_CLASS_UID: string;
    
    PDF_MIME_TYPE: string;
    
    // From @dcmjs-org/video
    buildVideoDataset(
        mp4Info: any,
        options?: { 
            baseDicom?: any; 
            video?: any;
        }
    ): any;
    
    videoBase: any;
    
    encapsulateVideo(
        mp4Bytes: Uint8Array,
        options?: { 
            transferSyntaxUID?: string; 
            fragmentSize?: number;
        }
    ): any;
    
    extractEncapsulatedVideo(dataset: any): Uint8Array | null;
    
    VIDEO_PHOTOGRAPHIC_SOP_CLASS_UID: string;
    
    DEFAULT_FRAGMENT_BYTES: number;
};

// Image instances from decoded pixels (codec-free) — v2's `image`.
export const image: {
    // From @dcmjs-org/imaging
    buildImageDataset(
        decodedImage: DecodedImage,
        options?: BuildImageOptions
    ): any;
    
    imageBase: any;
    
    derivedImageBase(
        derivedFrom: any | any[],
        options?: { 
            lossy?: boolean | { method: string; ratio: number };
        }
    ): () => any;
    
    SECONDARY_CAPTURE_SOP_CLASS_UID: string;
    
    parseJpegInfo(bytes: Uint8Array): JpegInfo;
    
    parseMp4Info(mp4Bytes: Uint8Array): any;
    
    h264TransferSyntaxUID(profileIdc: number, levelIdc: number): string | null;
};

// The streaming MP4 → events source has no v2 namespace; it rides along
// as a named export for event-stream consumers.
export function createVideoEventSource(
    mp4Bytes: Uint8Array,
    options?: {
        fragmentSize?: number;
        progressCallback?: (progress: number) => void;
    }
): any;

export default {
    media: typeof media;
    encapsulated: typeof encapsulated;
    image: typeof image;
    createVideoEventSource: typeof createVideoEventSource;
};