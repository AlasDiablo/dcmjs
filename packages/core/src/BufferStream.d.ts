/**
 * Buffer stream for handling DICOM data streams
 */
export class BufferStream {
    offset: number;
    startOffset: number;
    isLittleEndian: boolean;
    size: number;
    view: any;
    availableListeners: Array<() => void>;
    relayListeners: Array<() => void>;
    isComplete: boolean;
    clearBuffers: boolean;
    encoder: TextEncoder;

    constructor(options?: {
        littleEndian?: boolean;
        defaultSize?: number;
        clearBuffers?: boolean;
    });

    /**
     * Mark this stream as complete
     */
    setComplete(value?: boolean): void;

    /**
     * Check if value length is available
     */
    isAvailable(length: number, orComplete?: boolean): boolean;

    /**
     * Ensure bytes are available
     */
    ensureAvailable(bytes?: number): Promise<boolean> | boolean;

    /**
     * Check if there's pending demand
     */
    hasPendingDemand(): boolean;

    /**
     * Wait for consumer activity
     */
    awaitConsumerActivity(): Promise<void>;

    /**
     * Get buffer from stream
     */
    getBuffer(start: number, end: number): ArrayBuffer;

    /**
     * Increment offset
     */
    increment(offset: number): void;

    /**
     * Read unsigned 8-bit integer
     */
    readUint8(): number;

    /**
     * Read unsigned 16-bit integer
     */
    readUint16(): number;

    /**
     * Read unsigned 32-bit integer
     */
    readUint32(): number;

    /**
     * Read signed 8-bit integer
     */
    readInt8(): number;

    /**
     * Read signed 16-bit integer
     */
    readInt16(): number;

    /**
     * Read signed 32-bit integer
     */
    readInt32(): number;

    /**
     * Read float 32
     */
    readFloat32(): number;

    /**
     * Read float 64
     */
    readFloat64(): number;

    /**
     * Read ASCII string
     */
    readAsciiString(length: number): string;

    /**
     * Read encoded string
     */
    readEncodedString(length: number): string;

    /**
     * Write unsigned 8-bit integer
     */
    writeUint8(value: number): void;

    /**
     * Write unsigned 16-bit integer
     */
    writeUint16(value: number): void;

    /**
     * Write unsigned 32-bit integer
     */
    writeUint32(value: number): void;

    /**
     * Write signed 8-bit integer
     */
    writeInt8(value: number): void;

    /**
     * Write signed 16-bit integer
     */
    writeInt16(value: number): void;

    /**
     * Write signed 32-bit integer
     */
    writeInt32(value: number): void;

    /**
     * Write float 32
     */
    writeFloat32(value: number): void;

    /**
     * Write float 64
     */
    writeFloat64(value: number): void;

    /**
     * Write ASCII string
     */
    writeAsciiString(value: string): void;

    /**
     * Write encoded string
     */
    writeEncodedString(value: string): void;

    /**
     * Concatenate another buffer stream
     */
    concat(other: BufferStream): void;

    /**
     * Set endianness
     */
    setEndian(littleEndian: boolean): void;
}

/**
 * Read buffer stream class
 */
export class ReadBufferStream extends BufferStream {
    constructor(options?: {
        littleEndian?: boolean;
        defaultSize?: number;
        clearBuffers?: boolean;
    });
}

/**
 * Write buffer stream class
 */
export class WriteBufferStream extends BufferStream {
    constructor(options?: {
        littleEndian?: boolean;
        defaultSize?: number;
        clearBuffers?: boolean;
    });
}

/**
 * Deflated read buffer stream class
 */
export class DeflatedReadBufferStream extends BufferStream {
    constructor(options?: {
        littleEndian?: boolean;
        defaultSize?: number;
        clearBuffers?: boolean;
    });
}

export { BufferStream, ReadBufferStream, WriteBufferStream, DeflatedReadBufferStream };