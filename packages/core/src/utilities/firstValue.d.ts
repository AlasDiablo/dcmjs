/**
 * The first value of a naturalized attribute as a trimmed string, or null
 * for an absent, empty, or blank value. A number (IS, DS) becomes its
 * string form. Another type (for example a PN object) gives null.
 *
 * @param {*} value - a naturalized value
 * @returns {string|null}
 */
export function toStringFirst(value: any): string | null;

/**
 * The first value of a naturalized attribute as a finite number (with
 * {@link toFloat}), or null for an absent value or a value that is not a
 * number.
 *
 * @param {*} value - a naturalized value
 * @returns {number|null}
 */
export function toFloatFirst(value: any): number | null;