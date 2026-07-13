import { defineConfig } from "tsdown";

export default defineConfig({
    entry: {
        "svg2ttf": "src/svg2ttf.ts",
        "index": "src/index.ts",
    },
    sourcemap: false,
    minify: true,
    clean: true,
    dts: true,
    format: ["esm"],
    fixedExtension: false,
    outDir: "build",
    target: false,
});
