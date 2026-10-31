import js from "@eslint/js";
import tseslint from "typescript-eslint";

export default tseslint.config(
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    rules: {
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/no-unused-vars": ["warn", { "argsIgnorePattern": "^_" }],
      "no-empty": ["error", { "allowEmptyCatch": true }],
      "no-undef": "off",
      "no-console": "off",
    },
  },
  {
    ignores: [".next/**", "node_modules/**", "dist/**", ".chrome-*/**", "**/.chrome-*/**"],
  }
);
