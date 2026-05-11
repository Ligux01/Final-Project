import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";
import path from "node:path";
import { fileURLToPath } from "node:url";
import js from "@eslint/js";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const compat = new FlatCompat({
  baseDirectory: __dirname,
  recommendedConfig: js.configs.recommended,
  allConfig: js.configs.all,
});

export default defineConfig([
  globalIgnores([
    "**/package-lock.json",
    "**/yarn.lock",
    "**/dist/",
    "**/build/",
    "**/*.min.js",
    "**/*.bundle.js",
    "**/cypress/",
    "**/test/",
    "**/src/aboutPage.js",
    "**/cypress.config.js",
  ]),
  {
    extends: compat.extends("eslint:recommended"),

    languageOptions: {
      globals: {
        ...globals.browser,
      },

      ecmaVersion: 12,
      sourceType: "module",
    },

    rules: {
      "no-var": "error",
      "no-unused-vars": "error",
      "prefer-const": "error",
      semi: ["error", "always"],
      eqeqeq: "error",
      "no-console": "warn",
    },
  },
]);
