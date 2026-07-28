/*
 * type Errors =
 * | Error
 * | EvalError
 * | RangeError
 * | ReferenceError
 * | SyntaxError
 * | TypeError
 * | URIError
 */

/*
 * type Numeric =
 * | Number
 * | BigInt // not needed
 * | Math
 * | Date
 */

/*
 * type Textual =
 * | String
 * | RegExp
 */

/*
 * type Arrays =
 * | Array<unknown>
 * | ReadonlyArray<unknown>
 * | Int8Array
 * | Uint8Array
 * | Uint8ClampedArray
 * | Int16Array
 * | Uint16Array
 * | Int32Array
 * | Uint32Array
 * | Float32Array
 * | Float64Array
 * | BigInt64Array
 * | BigUint64Array
 */

/*
 * type Maps =
 * | Map<unknown, unknown>
 * | Set<unknown>
 * | ReadonlyMap<unknown, unknown>
 * | ReadonlySet<unknown>
 * | WeakMap<object, unknown>
 * | WeakSet<object>
 */

/*
 * type Structures =
 * | ArrayBuffer
 * | SharedArrayBuffer
 * | Atomics
 * | DataView
 * | JSON
 */

/*
 * type Abstractions =
 * | Function
 * | Promise<unknown>
 * | Generator
 * | GeneratorFunction
 */


// type WebAssembly = never

/**
 * Built-in object types
 * @example
 * ```ts
 * import {M} from 'ts-toolbelt'
 *
 * type test0 = Date extends M.BuiltIn ? 1 : 0          // 1
 * type test1 = {name: string} extends M.BuiltIn ? 1 : 0 // 0
 * ```
 */
export type BuiltIn =
    | Function
    | Error
    | Date
    | {readonly [Symbol.toStringTag]: string}
    | RegExp
    | Generator
