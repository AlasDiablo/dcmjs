/**
 * True for a VR code (two capital letters, for example "LO"); false for a
 * dictionary code such as "ox" or "xs", which is not a VR.
 */
export function isVrCode(vr: string): boolean;

/**
 * True when the dictionary does not fix the VR of an element: the dictionary
 * VR is data-dependent ("ox") or differs from the element VR, or the element
 * has no dictionary entry (NAT-I-VR-1). Such a VR goes into _vrMap.
 *
 * @param {Object} [entry] - the dictionary entry, when there is one
 * @param {string} [vr] - the VR of the element
 * @returns {boolean}
 */
export function vrNeedsRecord(entry?: any, vr?: string): boolean;

/**
 * The own _vrMap of `dataset`, created when it is missing. An Object.create
 * child gets a copy of the _vrMap of its prototype, so a VR that is set on
 * the child does not change the parent.
 */
export function ownVrMap(dataset: object): object;

/**
 * Records the VR of one element in a _vrMap when vrNeedsRecord says so.
 *
 * @param {Object} vrMap - the _vrMap of the dataset or item
 * @param {string} key - the naturalized key of the element
 * @param {Object} [entry] - the dictionary entry, when there is one
 * @param {string} [vr] - the VR of the element
 */
export function recordVr(vrMap: object, key: string, entry?: any, vr?: string): void;