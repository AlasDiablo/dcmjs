import { DEFAULT_INFORMATION_TAGS } from "../constants/dicom.js";

/**
 * Creates an information filter that tracks top-level DICOM attributes.
 *
 * @param {Set<string>} tags - Optional set of tag hex strings to track.
 *        If not provided, uses DEFAULT_INFORMATION_TAGS.
 * @returns {Object} A filter object that adds listener.information attribute
 */
export function createInformationFilter(tags?: Set<string>): any;

/**
 * A DICOM Metadata listener implements the basic listener for creating a dicom
 * metadata instance from a stream of notification events.
 *
 * There are additional listeners defined in @cornerstonejs/metadata as well as
 * other event sources in that package.
 *
 * **Important behaviors:**
 * - Each frame is ALWAYS delivered as an array (ArrayBuffer[]), even for single frames
 * - Video transfer syntaxes are handled as though they were a single frame
 * - Binary data can be delivered fragmented - a single frame may be split across multiple ArrayBuffer fragments
 * - Multiple fragments are combined into one array per frame
 *
 * **WARNING** This class is still under development, do not count on the API
 * not changing a bit over the next few dcmjs releases.
 */
export class DicomMetadataListener {
    current: any;
    fmi: any;
    dict: any;
    filters: any[];
    information: any;

    /**
     * Optional backpressure (drain) function. When set, the reader will await
     * the returned promise before emitting more fragment values, to avoid
     * having too many open streams or overwhelming the consumer.
     */
    _drain: () => Promise<void>;

    /**
     * Set the drain (pushback) function for backpressure. The function should
     * return a Promise that resolves when it is safe to emit more data (e.g.
     * when unsettled stream write count is below a limit). Node.js streams use
     * the term "drain" for this (see Writable 'drain' event).
     *
     * @param {(() => Promise<void>) | null} fn - Function that returns a Promise, or null to clear
     */
    setDrain(fn: (() => Promise<void>) | null): void;

    /**
     * Returns a Promise that resolves when the drain condition is met (or
     * immediately if no drain is set). Call this before emitting values to
     * apply backpressure.
     *
     * @returns {Promise<void>}
     */
    awaitDrain(): Promise<void>;

    /**
     * Creates a new DicomMetadataListener instance.
     *
     * @param {Object} options - Configuration options
     * @param {Object} options.informationFilter - Optional information filter to use.
     *        If not provided, creates one automatically.
     * @param {Set<string>} options.informationTags - Optional set of tag hex strings
     *        to track in listener.information. If not provided, uses default tags.
     * @param {...Object} filters - Optional filter objects that can intercept
     *        method calls. Each filter can have methods like addTag, startObject,
     *        pop, or value. Each filter method receives a 'next'
     *        function as the first argument, followed by the same arguments as
     *        the original method.
     *
     * @example
     * const listener = new DicomMetadataListener();
     *
     * @example
     * const listener = new DicomMetadataListener(
     *   { informationTags: new Set(['0020000D', '0020000E']) }
     * );
     *
     * @example
     * const listener = new DicomMetadataListener(
     *   {},
     *   {
     *     addTag(next, tag, tagInfo) {
     *       console.log('Adding tag:', tag);
     *       return next(tag, tagInfo);
     *     }
     *   }
     * );
     */
    constructor(options?: any, ...filters: any[]);

    /**
     * Initializes state, allowing it to be re-used.
     * @param {Object} options - Optional options to pass to the filters to re-initialize them
     * @param {Object} options.information - Optional information to pass to the filters
     * @returns {void}
     */
    init(options?: any): void;

    /**
     * Creates method chains for each method that can be filtered.
     * @private
     */
    _createMethodChains(): void;

    /**
     * Base implementation: Adds a new tag value
     * @private
     */
    _baseAddTag(tag: string, tagInfo: any): void;

    /**
     * Base implementation: Starts a new object, using the provided value
     * @private
     */
    _baseStartObject(dest?: any): void;

    /**
     * Base implementation: Pops the current value being created off the stack.
     * @private
     */
    _basePop(): any;

    /**
     * Base implementation: Registers a new value for the current destination being created.
     *
     * Note: Binary data (ArrayBuffer) can be delivered fragmented across multiple calls.
     * Multiple fragments are combined into arrays. Each frame is always delivered as an array.
     *
     * @private
     */
    _baseValue(v: any): void;

    /**
     * Gets the Transfer Syntax UID from the File Meta Information (FMI)
     * @returns {string|undefined} - Transfer syntax UID or undefined if not available
     */
    getTransferSyntaxUID(): string | undefined;
}