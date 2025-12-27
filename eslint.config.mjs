import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
  { files: ["**/*.{js,mjs,cjs}"], plugins: { js }, extends: ["js/recommended"], languageOptions: { globals: globals.browser } },
]);



// .eslintrc.js example
module.exports = {
  // ... other configurations
  'extends': [
    'eslint:recommended',
    'plugin:playwright/recommended' // Add this line
  ],
  // ... other configurations
};
