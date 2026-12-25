import { defineEslintConfig } from "@auaust/engrenage/eslint";

export default defineEslintConfig.at(import.meta.url)(
  {},
  {
    rules: {
      "engrenage/no-runtime-typeof": "off",
    },
  },
);
