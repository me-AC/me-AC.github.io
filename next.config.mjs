import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

/** Builds plain static files into out/, ready for any static host. */
export default {
  output: "export",
  turbopack: { root: dirname(fileURLToPath(import.meta.url)) },
};
