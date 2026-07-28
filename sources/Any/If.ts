import {Boolean} from '../Boolean/_Internal'

/**
 * Choose between `Then` and `Else`
 * @param B to check
 * @param Then to return if `B` is `1`
 * @param Else (?=`never`) to return if `B` is `0`
 * @example
 * ```ts
 * import {A} from 'ts-toolbelt'
 *
 * type test0 = A.If<1, 'then', 'else'> // 'then'
 * type test1 = A.If<0, 'then', 'else'> // 'else'
 * ```
 */
export type If<B extends Boolean, Then, Else = never> =
    B extends 1
    ? Then
    : Else
