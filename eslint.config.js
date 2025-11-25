/**
 * Minimal ESLint config to allow `next lint` to run.
 * Extends Next.js recommended rules and enables TypeScript support.
 */
module.exports = {
  root: true,
  extends: ["next/core-web-vitals"],
  rules: {
    // Keep defaults but allow some leniency for this project
    "@next/next/no-html-link-for-pages": "off",
  },
};
