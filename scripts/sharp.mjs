// sharp comes with Next and is not a direct dependency, so it is resolved through Next's own folder.
//   import sharp from "../scripts/sharp.mjs";
import { createRequire } from "node:module";
const viaNext = createRequire(createRequire(import.meta.url).resolve("next/package.json"));
export default viaNext("sharp");
