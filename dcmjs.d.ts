/**
 * TypeScript definitions for dcmjs package
 * Generated from dcmjs source code analysis
 */

// Main exports from @dcmjs-org/core
export * from "@dcmjs-org/core";

// Main exports from @dcmjs-org/parser
export * from "@dcmjs-org/parser";

// Main exports from @dcmjs-org/imaging
export * from "@dcmjs-org/imaging";

// Main exports from @dcmjs-org/media
export * from "@dcmjs-org/media";

// Data module types - core DICOM functionality
export interface DataModule {
    BitArray: any;
    ReadBufferStream: any;
    DeflatedReadBufferStream: any;
    WriteBufferStream: any;
    DicomDict: any;
    DicomMessage: any;
    DicomMetaDictionary: any;
    Tag: any;
    ValueRepresentation: any;
    Colors: any;
    datasetToDict: (dataset: any) => any;
    datasetToBuffer: (dataset: any) => ArrayBuffer;
    datasetToBlob: (dataset: any) => Blob;
    dictionary: any;
    registerTag: (tag: string | number, name: string, vr: string) => void;
    setVr: (dataset: any, tag: string | number, vr: string) => void;
    setAttribute: (dataset: any, tag: string | number, value: any) => void;
    setPersonName: (dataset: any, tag: string | number, value: any) => void;
    definePrivateAliases: (dataset: any, alias: string, tag: string | number) => void;
    frameDataset: (dataset: any, frameNumber: number) => any;
    findPrivateBlock: (dict: any, groupOrKey: number | string, creator?: string) => any;
    reservePrivateBlock: (dict: any, groupOrKey: number | string, creator?: string) => any;
    privateBlockKey: (group: number, creator: string) => string;
}

// Async module types
export interface AsyncModule {
    AsyncDicomReader: any;
}

// Derivations module types
export interface DerivationsModule {
    DerivedDataset: any;
    DerivedPixels: any;
    DerivedImage: any;
    Segmentation: any;
    StructuredReport: any;
    ParametricMap: any;
}

// Normalizers module types
export interface NormalizersModule {
    Normalizer: any;
    ImageNormalizer: any;
    MRImageNormalizer: any;
    EnhancedMRImageNormalizer: any;
    EnhancedUSVolumeNormalizer: any;
    CTImageNormalizer: any;
    PETImageNormalizer: any;
    SEGImageNormalizer: any;
    DSRNormalizer: any;
}

// Anonymizer module types
export interface AnonymizerModule {
    cleanTags: (dataset: any, tags: string[]) => void;
    getTagsNameToEmpty: () => string[];
}

// DICOM Web interface
export interface DicomWeb {
    baseURL: string;
    headers: any;
    
    storeInstances(dataset: any): Promise<any>;
    retrieveInstance(instanceUID: string): Promise<any>;
    retrieveStudy(studyInstanceUID: string): Promise<any>;
    retrieveSeries(seriesInstanceUID: string): Promise<any>;
    search(query: any): Promise<any>;
}

// Main dcmjs object structure
export interface Dcmjs {
    DICOMWEB: DicomWeb;
    adapters: any;
    constants: any;
    data: DataModule;
    derivations: DerivationsModule;
    normalizers: NormalizersModule;
    sr: any;
    utilities: any;
    log: any;
    anonymizer: AnonymizerModule;
    async: AsyncModule;
    media: any;  // Add media module
    parser: any; // Add parser module
    imaging: any; // Add imaging module
}

declare const dcmjs: Dcmjs;

// Main exports - this is what's available from the main dcmjs package
export { 
    DICOMWEB,
    adapters,
    anonymizer,
    async,
    constants,
    data,
    derivations,
    normalizers,
    sr,
    utilities,
    log,
    media,  // Add media export
    parser, // Add parser export
    imaging // Add imaging export
};

export default dcmjs;