/**
 * Split Data View class for handling DICOM data
 */
export default class SplitDataView {
    defaultSize: number;
    buffer: ArrayBuffer;
    view: DataView;
    offset: number;

    constructor(defaultSize?: number);

    /**
     * Get buffer from the data view
     */
    getBuffer(start: number, end: number): ArrayBuffer;

    /**
     * Read unsigned 8-bit integer
     */
    readUint8(offset: number): number;

    /**
     * Read unsigned 16-bit integer
     */
    readUint16(offset: number): number;

    /**
     * Read unsigned 32-bit integer
     */
    readUint32(offset: number): number;

    /**
     * Read signed 8-bit integer
     */
    readInt8(offset: number): number;

    /**
     * Read signed 16-bit integer
     */
    readInt16(offset: number): number;

    /**
     * Read signed 32-bit integer
     */
    readInt32(offset: number): number;

    /**
     * Read float 32
     */
    readFloat32(offset: number): number;

    /**
     * Read float 64
     */
    readFloat64(offset: number): number;
}