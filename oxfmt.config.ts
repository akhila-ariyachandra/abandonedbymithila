import { defineConfig } from "oxfmt";

export default defineConfig({
  sortImports: true,
  sortTailwindcss: {
    stylesheet: "./app/globals.css",
    functions: ["cn", "cva"],
    attributes: ["tw"],
  },
  ignorePatterns: [
    "next-env.d.ts",
    ".next",
    ".vercel",
    ".vscode",
    "pnpm-lock.yaml",
    "public",
    ".agents/skills",
    ".claude/skills",
    "sanity/schema.json",
    "sanity/types.ts",
  ],
});
