/**
 * DICOM Value Representation class
 */
export class ValueRepresentation {
    type: string;
    _isBinary: boolean;
    _allowMultiple: boolean;
    _isLength32: boolean;

    constructor(type: string);

    /**
     * Check if this VR is a string representation
     */
    isString(): boolean;

    /**
     * Read bytes from buffer stream
     */
    readBytes(stream: any, length: number): any;

    /**
     * Write bytes to buffer stream
     */
    writeBytes(stream: any, value: any, writeOptions?: any): number;

    /**
     * Check if this VR allows multiple values
     */
    allowMultiple(): boolean;

    /**
     * Check if this VR is binary
     */
    isBinary(): boolean;

    /**
     * Check if this VR has a 32-bit length
     */
    isLength32(): boolean;

    /**
     * Add value accessors for the VR
     */
    static addValueAccessorsFor(vr: string, value: any): any;

    /**
     * Create VR by type string
     */
    static createByTypeString(type: string): ValueRepresentation;

    /**
     * Parse unknown VR type
     */
    static parseUnknownVr(type: string): any;

    /**
     * Check if VR has value accessors
     */
    static hasValueAccessors(type: string): boolean;
}

/**
 * VR types mapping
 */
export const Vrs: {
    [key: string]: ValueRepresentation;
};

/**
 * Register a new VR type
 */
export function registerVr(code: string, vr: ValueRepresentation, flags?: any): void;

export { ValueRepresentation };