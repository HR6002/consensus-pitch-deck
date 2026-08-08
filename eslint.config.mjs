import coreWebVitals from "eslint-config-next/core-web-vitals";
import typescript from "eslint-config-next/typescript";

/**
 * Flat config, taken straight from eslint-config-next's own flat exports.
 * The FlatCompat bridge that create-next-app still scaffolds crashes on
 * eslint-config-next v16, so this skips it entirely.
 */
const eslintConfig = [
  ...coreWebVitals,
  ...typescript,
  { ignores: [".next/**", "legacy/**", "node_modules/**"] },
];

export default eslintConfig;
