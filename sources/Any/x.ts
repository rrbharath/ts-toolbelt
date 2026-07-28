const _ = Symbol('x')

/**
 * A placeholder that is used in various ways
 * @example
 * ```ts
 * import {A, F} from 'ts-toolbelt'
 *
 * declare const __: A.x
 * declare function curry<Fn extends F.Function>(fn: Fn): F.Curry<Fn>
 *
 * const add = curry((left: number, right: number) => left + right)
 * const add10 = add(10, __)
 *
 * const test0 = add10(32) // number
 * ```
 */
export type x = typeof _ & {}
