import {Value} from './Value'

/**
 * An object of JSON [[Value]]s
 * @example
 * ```ts
 * import {M} from 'ts-toolbelt'
 *
 * const test0: M.JSON.Object = {
 *     name: 'Ada',
 *     active: true,
 *     roles: ['admin', 'editor'],
 *     meta: {visits: 12},
 * }
 * ```
 */
export interface Object {
	[k: string]: Value;
}
