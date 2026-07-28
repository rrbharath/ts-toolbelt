import {Cast} from '../Any/Cast'
import {Pop} from '../List/Pop'

/**
 * @ignore
 */
type __Split<S extends string, D extends string, T extends string[] = []> =
    S extends `${infer BS}${D}${infer AS}`
    ? __Split<AS, D, [...T, BS]>
    : [...T, S]

/**
 * @hidden
 */
type _Split<S extends string, D extends string = ''> =
    D extends '' ? Pop<__Split<S, D>> : __Split<S, D>

/**
 * Split `S` by `D` into a [[List]]
 * @param S to split up
 * @param D to split at
 * @example
 * ```ts
 * import {S} from 'ts-toolbelt'
 *
 * type test0 = S.Split<'a.b.c', '.'> // ['a', 'b', 'c']
 * type test1 = S.Split<'abc'>        // ['a', 'b', 'c']
 * ```
 */
export type Split<S extends string, D extends string = ''> =
    _Split<S, D> extends infer X
    ? Cast<X, string[]>
    : never
