import {Cast} from '../Any/Cast'
import {Literal} from './_Internal'

/**
 * @hidden
 */
type _Replace<S extends string, R extends Literal, W extends Literal> =
    S extends `${infer BS}${R}${infer AS}`
    ? Replace<`${BS}${W}${AS}`, R, W>
    : S

/**
 * Replace `R` with `W` in `S`
 * @param S
 * @param R
 * @param W
 * @example
 * ```ts
 * import {S} from 'ts-toolbelt'
 *
 * type test0 = S.Replace<'user/:id', ':id', '42'> // 'user/42'
 * type test1 = S.Replace<'a-b-c', '-', '_'>       // 'a_b_c'
 * ```
 */
export type Replace<S extends string, R extends Literal, W extends Literal> =
    _Replace<S, R, W> extends infer X
    ? Cast<X, string>
    : never
