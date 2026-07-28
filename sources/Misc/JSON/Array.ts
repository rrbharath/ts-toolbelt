import {Value} from './Value'

/**
 * A list of JSON [[Value]]s
 * @example
 * ```ts
 * import {M} from 'ts-toolbelt'
 *
 * const test0: M.JSON.Array = [
 *     'hello',
 *     42,
 *     true,
 *     null,
 *     {nested: []},
 * ]
 * ```
 */
export interface List extends Array<Value> {}
