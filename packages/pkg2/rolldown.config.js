import { defineConfig } from "rolldown";
import { dts } from "rolldown-plugin-dts";

export default defineConfig({
  input: ["src/a.ts", "src/b.ts"],
  output: { cleanDir: true, dir: "dist", format: "esm" },
  plugins: [dts()],
});
