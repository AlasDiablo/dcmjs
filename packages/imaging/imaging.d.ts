/**
 * TypeScript definitions for @dcmjs-org/imaging package
 * Generated from dcmjs source code analysis
 */

// Imaging module exports
export function buildImageDataset(pixels: any, options?: any): any;
export function imageBase(): any;
export function secondaryCaptureImageBase(): any;
export const SECONDARY_CAPTURE_SOP_CLASS_UID: string;

export function derivedImageAttributes(dataset: any, options?: any): any;
export function derivedImageBase(): any;

export function parseJpegInfo(buffer: ArrayBuffer): any;
export function h264TransferSyntaxUID(profile: string, level: string): string;

// Export all imaging functions
export {
    buildImageDataset,
    imageBase,
    secondaryCaptureImageBase,
    SECONDARY_CAPTURE_SOP_CLASS_UID,
    derivedImageAttributes,
    derivedImageBase,
    parseJpegInfo,
    h264TransferSyntaxUID
};