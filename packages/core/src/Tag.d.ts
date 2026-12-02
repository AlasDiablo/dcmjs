/**
 * DICOM Tag class for handling DICOM tags
 */
export class Tag {
    value: number;

    constructor(value: number);

    /**
     * Convert tag to string representation
     */
    toString(): string;

    /**
     * Convert tag to clean string representation
     */
    toCleanString(): string;

    /**
     * Get clean string representation (cached)
     */
    get cleanString(): string;

    /**
     * Check if this tag equals another tag
     */
    is(t: number): boolean;

    /**
     * @returns true if the tag is an Item or Delimiter instruction
     */
    isInstruction(): boolean;

    /**
     * Get group part of the tag
     */
    group(): number;

    /**
     * Get element part of the tag
     */
    element(): number;

    /**
     * Check if this is a Pixel Data tag
     */
    isPixelDataTag(): boolean;

    /**
     * Check if this is a private creator tag
     */
    isPrivateCreator(): boolean;

    /**
     * Check if this is a meta information tag
     */
    isMetaInformation(): boolean;

    /**
     * Check if this is a private value tag
     */
    isPrivateValue(): boolean;

    /**
     * Create Tag from string representation
     */
    static fromString(str: string): Tag;

    /**
     * Create Tag from PString representation
     */
    static fromPString(str: string): Tag;

    /**
     * Create Tag from group and element numbers
     */
    static fromNumbers(group: number, element: number): Tag;

    /**
     * Read tag from buffer stream
     */
    static readTag(stream: any): Tag;

    /**
     * Reads the stream looking for the sequence item tags, returning them
     * as a buffer, and returning null on sequence delimiter tag.
     */
    static getNextSequenceItemData(stream: any): ArrayBuffer | null;

    /**
     * Write tag to buffer stream
     */
    write(stream: any, vrType: string, values: any[], syntax: string, writeOptions?: any): number;
}

export { Tag };