import { SEQUENCE_ITEM_TAG, UNDEFINED_LENGTH } from "../constants/dicom.js";
import { isBinaryData } from "./binaryFragment.js";

/**
 * PS3.5 §6.2.2: true when an explicit-VR UN value holds a sequence, encoded
 * as Implicit VR Little Endian. The rule applies only when the dictionary VR
 * `vr` is SQ, or is UN because the tag has no dictionary entry. The value
 * must start with the item tag (FFFE,E000), and the first item length must
 * be undefined or fit in the value. Any other value stays UN bytes.
 *
 * @param {DataView|SplitDataView} view - the bytes, with absolute offsets
 * @param {number} offset - the start of the value
 * @param {number} length - the value length
 * @param {string} vr - the VR after the dictionary lookup
 */
export function isUnSequenceValue(view: any, offset: number, length: number, vr: string): boolean;

/** True for an item dataset: an object whose keys are all tags ("00100010"). */
export function isItemDictLike(v: any): boolean;