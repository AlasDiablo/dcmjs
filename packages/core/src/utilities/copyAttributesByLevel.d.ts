/** Patient-level attributes (General Patient module identity). */
export const patientTags: Set<string>;

/** Study-level attributes (General Study and Patient Study modules). */
export const studyTags: Set<string>;

/** Series-level attributes (General Series module). */
export const seriesTags: Set<string>;

/** Patient + Study, the common "study context" pairing. */
export const patientStudyTags: Set<string>;

/**
 * The default level hierarchy, broadest first. Each entry is
 * `{ name, tags }`. There is no instance level: instance attributes have no
 * fixed list, so the caller sets them in `overrides`.
 *
 * A change to these entries or Sets changes the default for every caller. To
 * change one call only, pass a new list (see {@link extendDataLevels}) as the
 * `levels` option.
 */
export const DATA_LEVELS: { name: string; tags: Set<string> }[];

/**
 * Return a new level list with extra attributes added to the named levels.
 *
 * @param {Object[]} levels - a level list, for example `DATA_LEVELS`
 * @param {Object<string, Iterable<string>>} extraTags - level name to the
 *   attribute keywords to add, for example `{ patient: ["PatientComments"] }`
 * @returns {Object[]} a new level list
 */
export function extendDataLevels(levels: { name: string; tags: Set<string> }[], extraTags: Record<string, Iterable<string>>): { name: string; tags: Set<string> }[];

/**
 * Index of `dataLevel` in `levels`; throws for an unknown level name
 * (CORE-USR-3).
 *
 * @param {string} dataLevel
 * @param {Object[]} [levels=DATA_LEVELS]
 * @returns {number}
 */
export function dataLevelIndex(dataLevel: string, levels?: { name: string; tags: Set<string> }[]): number;

/**
 * Copy the attributes of a naturalized source instance that belong at or
 * above a given level of the DICOM information model.
 *
 * Patient-level attributes flow down to every level, and each level adds its
 * own. `_meta`/`_vrMap` are never copied, because those describe the
 * target's encoding.
 *
 * Only values that are present and not `""` are copied, so an empty Type 2
 * value never shadows a builder default.
 *
 * Object values (sequences, PN objects, binary) are the same objects as in
 * the source. To get independent values, pass `deepCloneInstance(source)`.
 *
 * @param {Object|Object[]} sourceInstance - a naturalized instance, or an
 *   array of them from one study (the first is read)
 * @param {string} [dataLevel="study"] - a level name from `levels`
 * @param {Object} [options]
 * @param {Object[]} [options.levels=DATA_LEVELS] - the level hierarchy
 * @returns {Object} a plain object of the copied attributes
 */
export function copyAttributesByLevel(
    sourceInstance: any | any[],
    dataLevel?: string,
    options?: { levels?: { name: string; tags: Set<string> }[] }
): any;