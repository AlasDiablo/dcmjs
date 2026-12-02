import { ValueRepresentation } from "../ValueRepresentation.js";
import {
    creatorText,
    firstFreeBlock,
    privateBlockKey
} from "./privateBlocks.js";

/**
 * Private blocks of a DICOM JSON dict (keys 'GGGGEEEE'), per PS3.5 7.8.1.
 *
 * The naturalized form groups a block under its block key (privateBlocks.js);
 * these functions give the same names at the dict level, for a caller that
 * builds or reads a dict directly (DicomDict, DicomMessage.readFile):
 *
 *     dicomDict.privateBlock("4D43:ACME 1.0").set("x01", "CS", ["HYBRID"]);
 *     findPrivateBlock(dict, "4D43:ACME 1.0")?.get("x01").Value;
 *
 * A block is named by its block key or by (group, creator); an element by
 * its number 0x00-0xFF or its element key "xEE". The creator is the
 * identity: the block number (`reservedBlock`) is looked up, or reserved at
 * the first free xx, never assumed. docs/specs/naturalized-dataset.md
 * NAT-U-PRIV-11 is the specification.
 */

/**
 * Finds the block a creator has reserved in a dict.
 *
 * @param {Object} dict DICOM JSON dict, keyed by 'GGGGEEEE'
 * @param {number|string} groupOrKey odd group number, or block key "gggg:creator"
 * @param {string} [creator] creator string, with a group number
 * @returns {Object|null} a block accessor, or null when the creator is absent
 */
export function findPrivateBlock(dict: any, groupOrKey: number | string, creator?: string): any;

/**
 * Finds the block a creator has reserved, or reserves the first free block
 * and writes the creator element. A block is free when the dict holds no
 * creator element for it and no element in its range.
 *
 * @param {Object} dict DICOM JSON dict, keyed by 'GGGGEEEE'
 * @param {number|string} groupOrKey odd group number, or block key "gggg:creator"
 * @param {string} [creator] creator string, with a group number
 * @returns {Object} a block accessor
 */
export function reservePrivateBlock(dict: any, groupOrKey: number | string, creator?: string): any;