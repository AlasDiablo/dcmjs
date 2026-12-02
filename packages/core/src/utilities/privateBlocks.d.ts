import { dictionary, lookupRegisteredTagByName } from "../dictionary.fast.js";
import { Tag } from "../Tag.js";
import { createLatin1Decoder } from "../charset/latin1.js";
import { base64ToArrayBuffer } from "./base64.js";
import { isBinaryData } from "./binaryFragment.js";
import { isVrCode, ownVrMap, recordVr } from "./vrMap.js";
import {
    definePersonNameAccessor,
    toPersonNameValue
} from "./personNameValue.js";
import { valueLength } from "./isMultiVM.js";
import log from "../log.js";

/**
 * Private data elements in the naturalized form (PS3.5 7.8.1).
 *
 * A Private Creator Data Element (gggg,00xx) reserves the block of elements
 * (gggg,xx00-xxFF). The naturalized form groups a reserved block under one
 * key, `${gggg}:${creator}`, so the block can move to another xx on write:
 *
 *     "0029:ACME": { creator: "ACME", reservedBlock: 0x10, x10: ["a"], x11: [...] }
 *     _vrMap: { "0029:ACME": { x10: "LO", x11: "OB" } }
 *
 * - `xEE` is the element number within the reserved block, as 2 hex digits.
 * - `creator` repeats the creator string of the key; the key is the authority.
 * - `reservedBlock` is the xx of the source; denaturalize keeps it when free.
 * - Non-enumerable aliases keep the older names: the 8-digit hex tag of each
 *   element and of the creator on the dataset, a registerTag() keyword on the
 *   dataset and in the block, and a private dictionary keyword in the block.
 *   Each alias reads the block through its key when it is used. A `delete` of
 *   a dataset alias removes that element (for the creator alias: the block)
 *   from the denaturalized output. Object.keys, JSON and denaturalize see only
 *   the block form.
 * - A private element without a creator keeps its 8-digit hex tag as the key,
 *   with its VR in _vrMap under that tag.
 *
 * docs/specs/naturalized-dataset.md (NAT-U-PRIV, NAT-U-HIST, NAT-U-RT) is
 * the specification.
 */

/** True for an 8-digit hex tag key, for example "00291001". */
export function isHexTag(key: string): boolean;

/**
 * True for an 8-digit hex tag of a private creator (gggg,0010-00FF) or a
 * private data element (Tag.isPrivateCreator / Tag.isPrivateValue).
 */
export function isPrivateTag(hexTag: string): boolean;

/**
 * The block key `gggg:creator` of a group (a number, or 4 hex digits) and a
 * creator. A line break in the creator is written as the text `\n` (and
 * `\r`); LO holds no backslash, so the key reads back to the same creator
 * (NAT-U-PRIV-1).
 */
export function privateBlockKey(group: number | string, creator: string): string;

/** The creator of the creator part of a block key: `\n` and `\r` unescaped. */
export function keyCreator(text: string): string;

/** The group and creator of a reserved block key, or undefined. */
export function parsePrivateBlockKey(key: string, value: any): any;

/** The registerTag() entry (or the dictionary entry) of an 8-digit hex tag. */
export function registeredTagEntry(hexTag: string): any;

/**
 * Defines the non-enumerable aliases of every reserved block in `target`
 * (see the module comment). The aliases derive from the blocks alone, so a
 * caller can call this again on a clone. An alias that was deleted stays
 * deleted.
 */
export function definePrivateAliases(target: object): void;

/**
 * Places the private elements of one dataset level into `target` in the
 * naturalized form, then defines the aliases.
 *
 * @param {Object} target - the naturalized dataset or sequence item
 * @param {Object} vrMap - its _vrMap
 * @param {{tag: string, vr?: string, value: *, entry?: Object}[]} elements -
 *   the private elements of the level (isPrivateTag), with naturalized values,
 *   in any order
 */
export function placePrivateElements(target: object, vrMap: object, elements: any[]): void;

/**
 * The creator string of a private creator value, without the LO padding. A
 * creator that was read as UN (implicit VR, or a gateway that converts
 * unknown VRs) holds bytes, or an `{ InlineBinary }` from DICOM JSON; the
 * first 64 bytes decode as LO text. A number, a reference or another object
 * is no creator.
 */
export function creatorText(value: any): string;

/**
 * The 8-digit hex tag of a flat private key: an 8-digit hex key, or a
 * registerTag() keyword of a private tag. Undefined for other keys.
 */
export function flatPrivateTag(key: string): string | undefined;

/**
 * Gives `copy`, a copy of the enumerable keys of `source`, the private
 * aliases of `source`. An element or block whose dataset alias was deleted on
 * `source` is removed from `copy`, so the copy writes what `source` writes.
 * Does nothing when `source` has no alias record of its own.
 */
export function copyPrivateAliases(source: object, copy: object): void;

/**
 * The block key and element key of a private alias on `dataset` (a hex tag
 * or a registerTag() keyword), or undefined when `name` is no live alias.
 */
export function privateAliasTarget(dataset: object, name: string): any;

/**
 * True when definePrivateAliases defined `name` on `dataset`, also when the
 * alias was deleted later.
 */
export function hasPrivateAliasRecord(dataset: object, name: string): boolean;

/**
 * The inverse of placePrivateElements: a shallow view of `dataset` where each
 * reserved block is a private creator plus 8-digit hex keys, with their VRs
 * in a flat _vrMap, so the hex-key path of denaturalizeDataset writes them.
 *
 * - A block keeps its reservedBlock when that xx is free in the group, and
 *   gets the first free xx otherwise. A flat private key (hex tag or
 *   registerTag() keyword) holds its xx.
 * - A flat private data element with no flat creator, in the reserved range
 *   of a block, joins that block, unless the block already holds that
 *   element number; then it holds the xx, and the block moves.
 * - An element or block whose dataset alias was deleted is left out.
 *
 * Returns `dataset` when it has no blocks.
 */
export function expandPrivateBlocks(dataset: object): object;

/**
 * The first free block number (0x10 to 0xFF) that is not in `used`.
 *
 * @param {Set<number>} used - the used block numbers
 * @returns {number|undefined} the first free block number, or undefined when none
 */
export function firstFreeBlock(used: Set<number>): number | undefined;