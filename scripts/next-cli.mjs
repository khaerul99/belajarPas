import { resolve } from "node:path";

// The workspace runtime's Windows SWC binary is invalid, so use Next's matching WASM build.
process.env.NEXT_TEST_WASM_DIR = resolve(process.cwd(), "node_modules/@next/swc-wasm-nodejs");

await import("next/dist/bin/next");
