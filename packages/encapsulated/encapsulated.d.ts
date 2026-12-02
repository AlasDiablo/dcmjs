/**
 * Type definitions for @dcmjs-org/encapsulated package
 * 
 * This package provides functionality to encapsulate and extract documents
 * (especially PDFs) within DICOM datasets.
 */

/**
 * Normalize ArrayBuffer | Uint8Array | Node Buffer to an exact ArrayBuffer.
 * Views are sliced by byteOffset/byteLength — a bare `.buffer` on a pooled
 * Node Buffer would hand back unrelated pool bytes. Another value is
 * returned as it is; the function does not check the type (CORE-IMP-11).
 */
export function toExactArrayBuffer(bytes: ArrayBuffer | Uint8Array): ArrayBuffer;

/**
 * Build a naturalized Encapsulated Document dataset with
 * {@link createInstance}, then set the document payload.
 * 
 * The MIME type is `mimeType`, else the `MIMETypeOfEncapsulatedDocument` of
 * the merged dataset (overrides, then inherited, then base). `mimeType` is
 * set after `createInstance`, so it wins over each form of `overrides`
 * (ENC-USR-4). `_meta` is a copy of the merged `_meta` (CORE-USR-13), with
 * the Explicit VR Little Endian default from the core base; a writer that
 * stores the data in another transfer syntax must update it.
 * 
 * The options follow CORE-USR-1 (`packages/core/README.md`): the options
 * object holds the controls, and the DICOM attributes go in
 * `options.overrides`, a naturalized DICOM provider with the forms of
 * `baseDicom`. An extra option key has no effect (CORE-USR-7). With
 * `dataLevel: "series"`, `instance` is the sample instance in the series
 * (CORE-USR-5).
 * 
 * `EncapsulatedDocumentLength (0042,0015)` records the exact byte length,
 * because the writer pads an odd-length OB value; see extractEncapsulatedPdf.
 * 
 * @param bytes - the document bytes to encapsulate
 * @param options - the {@link createInstance} options
 *   (`instance`, `dataLevel`, `levels`, `predecessor`, `postProcess`,
 *   `overrides`), plus:
 * @param options.baseDicom - base blocks
 * @param options.mimeType - a specialization of the MIME type
 * @returns naturalized dataset, ready for the Part 10 writers
 */
export function encapsulate(bytes: ArrayBuffer | Uint8Array, options?: {
    baseDicom?: any;
    mimeType?: string;
    instance?: any;
    dataLevel?: "series" | "instance";
    levels?: any;
    predecessor?: boolean;
    postProcess?: any;
    overrides?: any;
}): any;

/**
 * Recover the document bytes from a naturalized Encapsulated Document
 * instance of any type (PDF, CDA, STL, OBJ, MTL). No SOP class check; see
 * extractEncapsulatedPdf for the PDF form.
 * 
 * Accepts every payload shape a naturalized dataset can hold: an ArrayBuffer
 * or a view, a list of fragments (the naturalized form), or an
 * `{ InlineBinary }` wrapper (from DICOM JSON) around a base64 string, an
 * ArrayBuffer, or a view.
 * 
 * The Part 10 writer pads odd-length OB values with a trailing NUL. When
 * `EncapsulatedDocumentLength (0042,0015)` is present (encapsulate always
 * writes it), the payload is sliced to that exact length, so an even-length
 * original that ends in a zero byte survives. Without
 * the element, a single trailing 0x00 on an even stored length is trimmed
 * as pad only for a document type that never ends in 0x00: PDF, a text or
 * XML type (CDA, OBJ, MTL), or no MIME type (the PDF default). A binary
 * type such as STL keeps every byte.
 * 
 * @param dataset - naturalized Encapsulated Document instance
 * @returns the document bytes, or null when the dataset
 *   holds no bytes: no EncapsulatedDocument, or a reference such as
 *   `{ BulkDataURI }`
 */
export function extractEncapsulated(dataset: any): Uint8Array | null;

/**
 * Wrap PDF bytes into a naturalized Encapsulated PDF dataset.
 * 
 * Checks the PDF magic, then calls {@link encapsulate} with
 * `encapsulatedPdfBase` as the default `baseDicom`. All other options
 * (`instance`, `dataLevel`, `levels`, `predecessor`, `postProcess`,
 * `mimeType`, and `overrides`) pass through; see `createInstance` in
 * `@dcmjs-org/core`. The DICOM attributes go in `overrides`, a naturalized
 * DICOM provider with the forms of `baseDicom`. Bytes without the `%PDF-`
 * magic throw an error (ENC-USR-11).
 * 
 * @param pdfBytes - PDF bytes to encapsulate
 * @param options - encapsulation options
 * @returns naturalized dataset
 */
export function encapsulatePdf(pdfBytes: ArrayBuffer | Uint8Array, options?: {
    instance?: any;
    dataLevel?: "series" | "instance";
    levels?: any;
    predecessor?: boolean;
    postProcess?: any;
    mimeType?: string;
    overrides?: any;
    baseDicom?: any;
}): any;

/**
 * Recover the PDF from a naturalized Encapsulated PDF instance. Checks the
 * SOP class or the MIME type, then calls {@link extractEncapsulated}, which
 * documents the payload shapes and the pad handling (review finding 16). A
 * dataset that is not an Encapsulated PDF throws an error (ENC-USR-11).
 * 
 * @param dataset - naturalized Encapsulated PDF instance
 * @returns object with bytes, mimeType and title
 */
export function extractEncapsulatedPdf(dataset: any): {
    bytes: Uint8Array;
    mimeType: string;
    title: string;
};

/**
 * The default base of `encapsulate`: core defaults, the block above, and
 * `predecessorBase`, so `predecessor: true` lets a new document replace an
 * older one. The Encapsulated Document module does not define
 * `PredecessorDocumentsSequence`, but does not forbid it: it is a Standard
 * Extended SOP Class attribute.
 */
export const encapsulatedBase: any;

/**
 * The attributes that identify an Encapsulated PDF.
 */
export const pdfBase: {
    SOPClassUID: string;
    Modality: string;
    MIMETypeOfEncapsulatedDocument: string;
};

/**
 * The default base of `encapsulatePdf`: core instance defaults, the shared
 * encapsulated-document block, the predecessor block, and the PDF block. Use
 * `.items` to build a variant with a part replaced.
 */
export const encapsulatedPdfBase: any;

/**
 * Encapsulated PDF SOP Class UID
 */
export const ENCAPSULATED_PDF_SOP_CLASS_UID: string;

/**
 * PDF MIME Type
 */
export const PDF_MIME_TYPE: string;

/**
 * The base block shared by every encapsulated-document IOD: the SC Equipment
 * conversion fields and the Encapsulated Document module defaults.
 */
export function encapsulatedDocumentBase(context: any): any;