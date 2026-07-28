import {Split} from './Split'

import {At as AAt} from '../Any/At'

/**
 * Get the character at position `K`
 * @param S
 * @param K
 * @example
 * ```ts
 * import {S} from 'ts-toolbelt'
 *
 * type test0 = S.At<'hello', 1> // 'e'
 * type test1 = S.At<'hello', 4> // 'o'
 * type test2 = S.At<'hello', 8> // undefined
 * ```
 */
export type At<S extends string, K extends number> =
    AAt<Split<S, ''>, K>
