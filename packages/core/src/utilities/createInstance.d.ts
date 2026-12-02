import { DicomMetaDictionary } from "../DicomMetaDictionary.js";
import { EXPLICIT_LITTLE_ENDIAN } from "../constants/dicom.js";

/**
 * Combine base blocks into one block. Each item is a plain object, a function
 * `(context) => object`, an array of items, or another combined block; later
 * items win. The result keeps its parts on `.items`, so a caller can rebuild a
 * variant, for example `combineBases(...base.items.filter(i => i !== x), y)`.
 *
 * @param {...(Object|Function|Array)} items
 * @returns {Function} a base block
 */
export function combineBases(...items: any[]): Function;

/** Patient level: the Type 2 identity attributes, empty. */
export const patientBase: object;

/**
 * Study level: Type 2 empties, plus a new study when it is not inherited. An
 * inherited study gets empty StudyDate/StudyTime, which a source value
 * replaces.
 */
export function studyBase(context: any): object;

/**
 * Series level: a new series when it is not inherited. An inherited series
 * gets an empty SeriesNumber (Type 2), which a source value replaces.
 */
export function seriesBase(context: any): object;

/** Instance: a new SOP instance and the encoding defaults. */
export function instanceBase(context: any): object;

/** General Equipment: the creating software. */
export const equipmentBase: object;

/**
 * Reference instances in the Hierarchical SOP Instance Reference shape:
 * `[{ StudyInstanceUID, ReferencedSeriesSequence: [{ SeriesInstanceUID,
 * ReferencedSOPSequence: [{ ReferencedSOPClassUID,
 * ReferencedSOPInstanceUID }] }] }]`, one item for each study and series.
 *
 * @param {Object[]} instances - naturalized instances
 * @returns {Object[]} the study items
 */
export function hierarchicalReferences(instances: any[]): any[];

/** The core default: one block for each level, plus equipment. */
export const defaultInstanceBase: object;

/**
 * A base block that sets `SeriesNumber` to one more than the largest series
 * number in `seriesList` (naturalized, or DICOM JSON such as a QIDO-RS series
 * response). A value that is not an IS integer does not count. Put it after
 * `seriesBase`. It does nothing when the series is inherited.
 *
 * @param {Object[]} seriesList
 * @param {Function} [filter] - `(series) => boolean`, for example to count
 *   only the series of one modality
 * @returns {Function} a base block
 */
export function nextSeriesNumberBase(seriesList: any[], filter?: Function): Function;

/**
 * The default `postProcess` of {@link createInstance} (CORE-USR-15). It
 * deletes each top-level key whose value is `undefined`, and returns the same
 * dataset. It does not change nested values: the items of a sequence keep
 * their `undefined` values.
 *
 * @param {Object} dataset - a naturalized dataset
 * @returns {Object} the same dataset
 */
export function removeUndefinedAttributes(dataset: object): object;

/**
 * Create a naturalized instance. The user requirements are CORE-USR-1 to
 * CORE-USR-15 in `packages/core/README.md`; the implementation requirements
 * are CORE-IMP-n there. The merge is
 *
 *     baseDicom  <  inherited  <  overrides
 *
 * - `baseDicom` is a naturalized DICOM provider: a base block (see
 *   {@link combineBases}). Function blocks get a context: `{ dataLevel,
 *   levels, instance, predecessor, inherits(levelName), date, time,
 *   dateTime, options }`, where `inherits(name)` is true when the level
 *   comes from `instance`.
 * - `inherited` is `copyAttributesByLevel(instance, dataLevel, { levels })`.
 *   The default levels hold no identity of `instance` (CORE-USR-4). Its
 *   object values are shared with `instance` (CORE-IMP-6).
 * - `overrides` is a naturalized DICOM provider with the same forms as
 *   `baseDicom`. `resolveBase(options.overrides, context)` resolves it. Each
 *   key goes into the merge (CORE-USR-7), also a key with an `undefined`
 *   value. An 8-hex key needs a `_vrMap` entry; the hex form of a standard
 *   tag does not replace its keyword form.
 *
 * The resolution order (CORE-IMP-1): the context is built first; then
 * `baseDicom` resolves, then `overrides` resolves once, with the same
 * context. Then the merge runs, and then `postProcess(result, context)`.
 * The return value of `postProcess` is the return value of `createInstance`.
 * The default `postProcess` is {@link removeUndefinedAttributes}, so an
 * `undefined` value removes the attribute (CORE-USR-8). Use `""` or `null`
 * for a Type 2 empty value.
 *
 * The options object holds the control keys below; attributes go in
 * `overrides`. Another top-level key has no effect (CORE-USR-7). An unknown
 * `dataLevel` throws (CORE-USR-3).
 *
 * With `dataLevel: "series"` (or a deeper custom level), `instance` is the
 * sample instance in the series, and the new InstanceNumber is the sample
 * InstanceNumber + 1 (CORE-USR-5).
 *
 * @example
 * createInstance({
 *     instance: prior,
 *     dataLevel: "series",
 *     overrides: { SeriesDescription: "Report" }
 * });
 *
 * @param {Object} [options]
 * @param {*} [options.baseDicom=defaultInstanceBase]
 * @param {Object|Object[]} [options.instance] - naturalized source
 *   instance(s); naturalize DICOM JSON first with
 *   `DicomMetaDictionary.naturalizeDataset`
 * @param {string} [options.dataLevel="study"]
 * @param {Object[]} [options.levels=DATA_LEVELS]
 * @param {boolean} [options.predecessor=false] - reference each `instance` as
 *   a predecessor; no effect unless the base includes
 *   {@link predecessorBase}
 * @param {Object|Function|Array} [options.overrides] - a naturalized DICOM
 *   provider (the forms of `baseDicom`) whose attributes replace the base and
 *   inherited values
 * @param {Function} [options.postProcess=removeUndefinedAttributes] -
 *   `(dataset, context) => dataset`, called on the merged result; its
 *   return value is the result (CORE-USR-15)
 * @returns {Object} naturalized dataset
 */
export function createInstance(options?: any): object;