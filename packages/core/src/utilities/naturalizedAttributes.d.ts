import { DicomMetaDictionary } from "../DicomMetaDictionary.js";
import BINARY_VRS from "./binaryVRs.js";
import { valueLength } from "./isMultiVM.js";
import { binaryValue, sequenceValue, simpleValue } from "./naturalValues.js";
import {
    isHexTag,
    isPrivateTag,
    hasPrivateAliasRecord,
    privateAliasTarget,
    registeredTagEntry
} from "./privateBlocks.js";
import {
    definePersonNameAccessor,
    toPersonNameValue
} from "./personNameValue.js";
import { isVrCode, ownVrMap, vrNeedsRecord } from "./vrMap.js";
import { checkBinaryAs } from "./binaryFragment.js";
import { overlayElementTarget } from "./overlaySequence.js";

/**
 * Utilities that add or replace one attribute of a naturalized dataset in
 * the naturalized form (docs/specs/naturalized-dataset.md, NAT-U-SET).
 */

/**
 * The naturalized key of `key` in `dataset` (NAT-U-SET-4): an 8-digit hex
 * tag is uppercase. A standard hex tag, or a private one with no block alias
 * (live or deleted), is its keyword when the dictionary or registerTag() has
 * one. A deleted block alias keeps its hex name, so a set after the delete
 * makes a new flat element (NAT-U-HIST-7).
 */
export function naturalKey(dataset: object, key: string): string;

/** Throws for a private creator alias, which is read-only (NAT-U-SET-4). */
export function assertNotCreator(dataset: object, key: string): any;

/** The dictionary entry of a keyword, a registerTag() keyword or a hex tag. */
export function entryFor(key: string): any;

/**
 * Sets the VR of one attribute in `dataset._vrMap`, and creates `_vrMap`
 * when the dataset has none. A private hex alias (or registerTag() keyword)
 * of a block element sets the VR of that element in its block. A private
 * creator is always LO, so a creator alias changes nothing (NAT-U-VR-3).
 *
 * @param {Object} dataset - a naturalized dataset or sequence item
 * @param {string} key - the attribute key, or a private block key
 * @param {string} vr - for example "LO"
 * @param {string} [elementKey] - with a block key: the element, e.g. "x01"
 */
export function setVr(dataset: object, key: string, vr: string, elementKey?: string): void;

/**
 * Adds or replaces an attribute in the naturalized form. `length` is the
 * value count: 1 stores a single value (null for no value); any other
 * length stores a list ([] for no value), as for VM > 1. Without `length`,
 * the dictionary VM decides, and an attribute with no dictionary VM (a
 * private or unknown element) is a list. A sequence stores its items by
 * NAT-U-SQ (the array-like item object for one item), a binary VR stores a
 * list of fragments or null, and a PN value goes through setPersonName. The
 * VR goes into `_vrMap` when the dictionary does not fix it.
 *
 * @param {Object} dataset - a naturalized dataset or sequence item
 * @param {string} key - a keyword, an 8-digit hex tag, or a private alias
 * @param {*} value
 * @param {Object} [options]
 * @param {string} [options.vr] - the VR, when the dictionary has none
 * @param {number} [options.length] - the value count
 * @param {"ArrayBuffer"|"Uint8Array"} [options.binaryAs="ArrayBuffer"] -
 *   the type of each fragment of a binary value
 * @returns {*} the stored value
 */
export function setAttribute(dataset: object, key: string, value: any, options?: any): any;

/**
 * Adds or replaces a PN attribute. The value (a PN string such as
 * "Doe^John" or "A^B\\C^D", a component object, or a list) is stored in the
 * component form (toPersonNameValue), and the attribute gets the converting
 * setter, so a later assignment of a string converts too. `length` is the
 * value count: 1 for one name (null for none), else a list. Without
 * `length`, the dictionary VM decides (PatientName gives one name).
 *
 * @param {Object} dataset - a naturalized dataset or sequence item
 * @param {string} key - a keyword, an 8-digit hex tag, or a private alias
 * @param {*} value
 * @param {number} [length]
 * @returns {Object|Object[]|null} the stored value
 */
export function setPersonName(dataset: object, key: string, value: any, length?: number): any;

// The VR goes into _vrMap by the rule of vrNeedsRecord (NAT-I-VR-1); a
// private block element always records it in its block.
export function storeVr(dataset: object, key: string, entry: any, vr: string): void;