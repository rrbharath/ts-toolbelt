/**
 * All primitive types
 * @example
 * ```ts
 * import {M} from 'ts-toolbelt'
 *
 * type test0 = string extends M.Primitive ? 1 : 0       // 1
 * type test1 = undefined extends M.Primitive ? 1 : 0    // 1
 * type test2 = {name: string} extends M.Primitive ? 1 : 0 // 0
 * ```
 */
export type Primitive =
    | boolean
    | string
    | number
    | bigint
    | symbol
    | undefined
    | null
