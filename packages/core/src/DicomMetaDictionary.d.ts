/**
 * DICOM Metadata Dictionary class for handling DICOM metadata
 */
export class DicomMetaDictionary {
    customDictionary: any;
    customNameMap: any;

    constructor(customDictionary?: any);

    /**
     * Lookup tag by tag instance
     */
    static lookupTag(tag: any): any;

    /**
     * Punctuate a raw tag string
     */
    static punctuateTag(rawTag: string): string;

    /**
     * Lookup tag by hex string
     */
    static lookupTagHex(hexTag: string): any;

    /**
     * Lookup tag range by hex string
     */
    static lookupTagRangeHex(hexTag: string): any;

    /**
     * Naturalize a dataset
     */
    static naturalizeDataset(dataset: any, options?: any): any;

    /**
     * Denaturalize a dataset
     */
    static denaturalizeDataset(dataset: any, options?: any): any;

    /**
     * Get all standard tag entries
     */
    static getAllStandardTagEntries(): any[];

    /**
     * Lookup private tag
     */
    static lookupPrivateTag(tag: any): any;

    /**
     * Generate custom name map
     */
    static _generateCustomNameMap(customDictionary: any): any;
}

export { DicomMetaDictionary };