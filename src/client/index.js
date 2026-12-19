import { createDshPlugin } from './dsh-plugin.js';

/* The build wrapper supplies the host module loader and computes the module id
   from the request URL; this entry stays a plain ES module so esbuild can
   bundle it with the host's React externals. */
export function createClient() {
  return createDshPlugin();
}
