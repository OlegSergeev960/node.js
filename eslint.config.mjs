import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";
import prettier from 'eslint-plugin-prettier';
import pluginPrettierRecommended from 'eslint-config-prettier';

export default defineConfig([
  { 
    files: ["**/*.{js,mjs,cjs}"], 
    plugins: { js }, 
    extends: ["js/recommended"] 
  },
  pluginPrettierRecommended,
  {
    rules: {
      'prettier/prettier': ['error', { singleQuote: true, semi: false }]
    }
  },
  {
    languageOptions: { 
      globals: globals.browser 
    }
  }
]);