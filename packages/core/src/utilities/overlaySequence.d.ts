import log from "../log.js";
import { rangeEntries } from "../dictionary.ranges.data.js";
import { sequenceValue } from "./naturalValues.js";

/**
 * Overlay groups (60xx, xx even) in the naturalized form
 * (docs/specs/naturalized-dataset.md, NAT-U-OVL). All overlay groups use the
 * same keywords, so each group is one item of `OverlaySequence`, with its
 * group as `group` ("6002") and its attributes by keyword. As for a private
 * block, the 8-digit hex tag of each element (`"60023000"`) is a
 * non-enumerable alias on the dataset, and a delete of the alias removes the
 * element from the output.
 */

/** Naturalized name of the overlay groups, which DICOM has as groups 60xx. */
export const OVERLAY_SEQUENCE: string;

/**
 * The overlay group ("6000" to "60FE", even) of an 8-digit hex tag, else
 * undefined. An odd 60xx group is private, not an overlay.
 */
export function overlayGroupOfTag(tag: string): string | undefined;

/** The overlay keyword of an 8-digit hex tag, or undefined. */
export function overlayKeyword(tag: string): string | undefined;

/**
 * The item of `overlays` (group -> item) that receives the element `tag`, or
 * undefined when `tag` is not in an overlay group. The item is created on
 * first use. Both producers call it, so they give the same items.
 */
export function overlayItem(overlays: any, tag: string): any;

/**
 * Sets `target.OverlaySequence` from `overlays` (group -> item): the items in
 * group order, each with `group`, by the sequence rule (NAT-U-SQ). Then
 * defines the hex-tag aliases.
 */
export function placeOverlayItems(target: any, overlays: any): void;

/**
 * Defines a non-enumerable alias `gggg eeee` on `target` for each element of
 * each OverlaySequence item. The alias reads and writes the item that the
 * dataset holds for that group when it is used. Without that item, a write
 * makes a flat hex element. An alias that was deleted stays deleted.
 */
export function defineOverlayAliases(target: any): void;

/** The hex tags of the overlay aliases of `dataset` that were deleted. */
export function deletedAliases(dataset: any): Set<string>;

/**
 * Gives `copy`, a copy of the enumerable keys of `source`, the overlay
 * aliases of `source`. An element whose alias was deleted on `source` is
 * removed from the items of `copy`, so the copy writes what `source` writes.
 */
export function copyOverlayAliases(source: any, copy: any): void;

/**
 * The item and keyword that a write of the hex tag `tag` goes to in
 * `dataset`, or undefined when `tag` is no overlay element or its alias was
 * deleted. With `create`, a missing item is added to OverlaySequence.
 */
export function overlayElementTarget(dataset: any, tag: string, create?: boolean): any;

/** True for a key that denaturalizeOverlays writes: the sequence or a hex key. */
export function isOverlayKey(key: string): boolean;

/**
 * Writes the overlays of the naturalized `dataset` into `target`, a DICOM
 * JSON dict: first its flat overlay hex keys, then each OverlaySequence item,
 * so an item wins. `denaturalize(item)` gives the dict of one item. An item
 * without `group` takes group 6000 + 2 * index; `group` can be a number. An
 * element whose alias was deleted is left out.
 */
export function denaturalizeOverlays(dataset: any, target: any, denaturalize: Function): void;