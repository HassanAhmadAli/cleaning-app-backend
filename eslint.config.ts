import js from "@eslint/js";
import globals from "globals";
import tseslintParser from "@typescript-eslint/parser";
import { defineConfig } from "eslint/config";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig([

  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts}"],
    extends: ["js/recommended"],
    languageOptions: {
      globals: globals.node,
    },
  },


  {
    files: ["**/*.ts"],
    languageOptions: {
      parser: tseslintParser,
    },
    extends: ["plugin:@typescript-eslint/recommended"],
  },


  {
    files: ["api/api-customer/**/*.ts"],
    languageOptions: {
      parserOptions: {
        project: path.resolve("./api/api-customer/tsconfig.json"),
        tsconfigRootDir: path.resolve("./api/api-customer"),
      },
    },
  },
  {
    files: ["api/api-emplyee/**/*.ts"],
    languageOptions: {
      parserOptions: {
        project: path.resolve("./api/api-emplyee/tsconfig.json"),
        tsconfigRootDir: path.resolve("./api/api-emplyee"),
      },
    },
  },
  {
    files: ["api/api-super-admin/**/*.ts"],
    languageOptions: {
      parserOptions: {
        project: path.resolve("./api/api-super-admin/tsconfig.json"),
        tsconfigRootDir: path.resolve("./api/api-super-admin"),
      },
    },
  },
   {
    files: ["api/api-company-admin/**/*.ts"],
    languageOptions: {
      parserOptions: {
        project: path.resolve("./api/api-company-admin/tsconfig.json"),
        tsconfigRootDir: path.resolve("./api/api-company-admin"),
      },
    },
  },
  {
    files: ["api/api-regional-admin/**/*.ts"],
    languageOptions: {
      parserOptions: {
        project: path.resolve("./api/api-regional-admin/tsconfig.json"),
        tsconfigRootDir: path.resolve("./api/api-regional-admin"),
      },
    },
  },
]);
