import {Split} from './Split'
import {Length as LLength} from '../List/Length'

/**
 * Get the length of a `string`
 * @param S
 * @example
 * ```ts
 * import {S} from 'ts-toolbelt'
 *
 * type test0 = S.Length<'hello'> // 5
 * type test1 = S.Length<''>      // 0
 * ```
 */
export type Length<S extends string> =
    LLength<Split<S, ''>>
