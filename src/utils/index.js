// src/utils/index.js

/**
 * Combines multiple class names into one string.
 * Ignores falsy values like undefined, null, or false.
 * @param  {...any} classes
 * @returns {string}
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}
