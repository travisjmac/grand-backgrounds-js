import type { Scene, StartOptions } from './index.js';

/** Start a scene with this one style. The module holds no others, so every `effect` can only name this style. */
export function start(options?: StartOptions): Scene;
