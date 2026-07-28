import {List} from '../List/List'
import {Literal} from './_Internal'
import {Cast} from '../Any/Cast'

/**
 * @hidden
 */
type _Join<T extends List, D extends string> =
    T extends [] ? '' :
    T extends [Literal] ? `${T[0]}` :
    T extends [Literal, ...infer R] ? `${T[0]}${D}${_Join<R, D>}` :
    string

/**
 * Concat many literals together
 * @param T to concat
 * @param D to delimit
 * @example
 * ```ts
 * import {S} from 'ts-toolbelt'
 *
 * type test0 = S.Join<['a', 'b', 'c']>      // 'abc'
 * type test1 = S.Join<['a', 'b', 'c'], '-'> // 'a-b-c'
 * ```
 */
export type Join<T extends List<Literal>, D extends string = ''> =
    _Join<T, D> extends infer X
    ? Cast<X, string>
    : never
