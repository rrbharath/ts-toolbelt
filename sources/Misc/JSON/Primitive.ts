/**
 * Basic JSON Value
 * @example
 * ```ts
 * import {M} from 'ts-toolbelt'
 *
 * const test0: M.JSON.Primitive = 'hello'
 * const test1: M.JSON.Primitive = 42
 * const test2: M.JSON.Primitive = null
 *
 * // @ts-expect-error
 * const test3: M.JSON.Primitive = {name: 'Ada'}
 * ```
 */
export type Primitive = string | number | boolean | null;
