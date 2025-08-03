import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import pluginReact from "eslint-plugin-react";
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { globalIgnores, defineConfig } from "eslint/config";

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}"],
    plugins: { js },
    extends: [
      js.configs.recommended,
      reactHooks.configs['recommended-latest'],
      reactRefresh.configs.vite,
    ], settings: {
      react: {
        version: "detect",
      },
    },
    languageOptions: { globals: globals.browser }
  },
  tseslint.configs.recommended,
  pluginReact.configs.flat.recommended,
  {
    files: ["**/*.{js,mjs,cjs,ts,jsx,tsx}"],
    rules: {
      "@typescript-eslint/no-unused-vars": [
        "warn",
        {
          "args": "all",
          "argsIgnorePattern": "(React|e|error|set|get|state|^_)",
          "caughtErrors": "all",
          "caughtErrorsIgnorePattern": "(React|e|error|set|get|state|^_)",
          "destructuredArrayIgnorePattern": "^_",
          "varsIgnorePattern": "(React|e|error|set|get|state|^_)",
          "ignoreRestSiblings": true
        }
      ],
      "@typescript-eslint/no-explicit-any": [
        "warn",
        {
          "fixToUnknown": true
        }
      ],
      "@typescript-eslint/consistent-type-imports": "warn",
      "react/react-in-jsx-scope": "off"
    }
  },
  {
    files: ["src/components/ui/*.{js,mjs,cjs,ts,jsx,tsx}"],
    rules: {
      "react-refresh/only-export-components": "off",
      // "@typescript-eslint/consistent-type-imports": "off"
    }
  }
]);
