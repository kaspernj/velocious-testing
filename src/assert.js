// @ts-check

/**
 * Throws when `value` is falsy and narrows its type for the type checker.
 *
 * Drop-in replacement for the `node:assert/strict` `assert` type guard without
 * a Node built-in dependency: `assert(typeof value === "string")` narrows
 * `value` to `string`, `assert(Array.isArray(value))` narrows it to an array,
 * and a truthy guard narrows away `undefined` and `null`.
 *
 * @param {unknown} value Value that must be truthy.
 * @param {string | Error} [message] Failure message, or the error to throw.
 * @returns {asserts value}
 */
export function assert(value, message) {
  if (!value) {
    throw message instanceof Error ? message : new Error(message || "Assertion failed.")
  }
}