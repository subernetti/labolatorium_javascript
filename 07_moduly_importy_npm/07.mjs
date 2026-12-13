import { add } from "./math.mjs";
// import { add } from "math.mjs"; ERR_MODULE_NOT_FOUND
import { basename } from "node:path";
console.log(add(2,3));
console.log(basename("/tmp/example.txt"));
