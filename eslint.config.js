import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";

export default defineConfig({
  files: ["**/*.ts"],
  extends: [tseslint.configs.strictTypeChecked],
  languageOptions: {
    parserOptions: {
      projectService: true,
    },
  },
  rules: {
    "no-restricted-properties": [
      "error",
      {
        object: "Math",
        property: "random",
        message: "É previsível. Use crypto.getRandomValues (docs/seguranca.md).",
      },
    ],
  },
});
