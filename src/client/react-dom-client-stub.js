/* The DSH adapter renders core components through the host sidebar and never
   calls the standalone mount() helper, so react-dom/client is not bundled and
   the host only has to provide React. */
export function createRoot() {
  throw new Error('json-tree-kit mount() is unavailable in the DSH adapter');
}
