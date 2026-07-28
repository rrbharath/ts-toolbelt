import {Primitive} from './Primitive'
import {List} from './Array'
import {Object} from './Object'

/**
 * Any JSON data/value
 * @example
 * ```ts
 * import {M} from 'ts-toolbelt'
 *
 * const test0: M.JSON.Value = {
 *     user: {
 *         name: 'Ada',
 *         scores: [1, 2, 3],
 *         verified: true,
 *         note: null,
 *     },
 * }
 * ```
 */
export type Value = Primitive | Object | List
