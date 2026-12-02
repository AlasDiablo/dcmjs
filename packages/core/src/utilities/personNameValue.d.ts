import dicomJson from "./dicomJson.js";
import addAccessors from "./addAccessors.js";

/**
 * A PN value in the naturalized form (NAT-U-VAL-5): the component object
 * `{ Alphabetic, Ideographic, Phonetic }`, or a list of them, with the PN
 * value accessors (String() gives the DICOM PN string). A single component
 * object is array-like, as a single-item sequence (NAT-U-SQ-1):
 * `pn[0] === pn`, `pn.length === 1`, and `for...of` gives it once.
 *
 * The input is a PN string (`"Doe^John"`, `"A^B=C\\D^E"`), a component
 * object, or a list of strings and objects. `length` is the value count:
 * 1 gives one component object (null for no value), and any other value or
 * none gives a list ([] for no value). A length of 1 with more than one
 * value keeps the list.
 *
 * @param {string|Object|Array|null|undefined} value
 * @param {number} [length]
 * @returns {Object|Object[]|null}
 */
export function toPersonNameValue(value: string | object | any[] | null | undefined, length?: number): any;

/**
 * Makes `target[key]` a PN attribute with a converting setter: an assigned
 * string, object or list is stored as toPersonNameValue(value, length). The
 * property stays enumerable, so Object.keys, JSON and denaturalize see it.
 *
 * @param {Object} target - a naturalized dataset or sequence item
 * @param {string} key - the attribute key, for example "PatientName"
 * @param {number} [length] - 1 for a single value (VM 1), else a list
 * @param {*} [value] - the initial value; target[key] when not given
 */
export function definePersonNameAccessor(target: object, key: string, length?: number, ...value: any[]): void;