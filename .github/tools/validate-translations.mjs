import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { join, resolve, relative } from "node:path";

const root = process.cwd();
const localesDir = resolve(root, "src/assets/i18n");

if (!existsSync(localesDir)) {
  // El scaffolding base no tiene catalogos i18n todavia: sin nada que validar, sale en verde.
  console.log(
    `Translation validation skipped: no i18n directory at ${relative(root, localesDir)}.`,
  );
  process.exit(0);
}

const localeFiles = readdirSync(localesDir).filter((f) => f.endsWith(".json"));
if (localeFiles.length < 2) {
  console.error("Need at least two locale JSON files to compare.");
  process.exit(1);
}

const locales = Object.fromEntries(
  localeFiles.map((file) => [
    file.replace(".json", ""),
    JSON.parse(readFileSync(join(localesDir, file), "utf8")),
  ]),
);

function getLeafKeys(value, prefix = "") {
  return Object.entries(value)
    .flatMap(([key, nestedValue]) => {
      const currentKey = prefix ? `${prefix}.${key}` : key;

      if (
        typeof nestedValue === "object" &&
        nestedValue !== null &&
        !Array.isArray(nestedValue)
      ) {
        return getLeafKeys(nestedValue, currentKey);
      }

      return [currentKey];
    })
    .sort();
}

function hasTranslation(locale, key) {
  return key.split(".").every((part) => {
    if (
      typeof locale !== "object" ||
      locale === null ||
      !Object.hasOwn(locale, part)
    ) {
      return false;
    }

    locale = locale[part];
    return true;
  });
}

const keySets = Object.fromEntries(
  Object.entries(locales).map(([name, catalog]) => [
    name,
    getLeafKeys(catalog),
  ]),
);

const names = Object.keys(keySets);
const [referenceName, ...others] = names;
const referenceKeys = keySets[referenceName];

const problems = [];

for (const name of others) {
  const missing = referenceKeys.filter((k) => !keySets[name].includes(k));
  const extra = keySets[name].filter((k) => !referenceKeys.includes(k));
  if (missing.length > 0) {
    problems.push(`Keys missing from ${name}: ${missing.join(", ")}`);
  }
  if (extra.length > 0) {
    problems.push(`Keys only in ${name}: ${extra.join(", ")}`);
  }
}

function collectSourceFiles(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const entryPath = join(dir, entry.name);

    if (statSync(entryPath).isDirectory()) {
      return collectSourceFiles(entryPath);
    }

    return entry.name.endsWith(".ts") ? [entryPath] : [];
  });
}

const sourceDirs = ["src/app", "src/main.ts"]
  .map((p) => resolve(root, p))
  .filter((p) => existsSync(p));

const appKeys = new Set(
  sourceDirs
    .flatMap((dir) => collectSourceFiles(dir))
    .flatMap((filePath) =>
      readFileSync(filePath, "utf8").match(
        /t\s*\(\s*["'`]([A-Za-z0-9_.]+)["'`]/g,
      ) ?? [],
    )
    .map((m) => m.replace(/^t\s*\(\s*["'`]/, "").replace(/["'`]$/, ""))
    .filter((key) => !key.endsWith(".")),
);

const missingKeys = [...appKeys].filter(
  (key) => !names.every((name) => hasTranslation(locales[name], key)),
);

if (missingKeys.length > 0) {
  problems.push(`App keys missing from a locale: ${missingKeys.join(", ")}`);
}

if (problems.length > 0) {
  console.error("Translation validation failed.");
  for (const problem of problems) console.error(problem);
  process.exitCode = 1;
} else {
  console.log(
    `Translation validation passed: ${referenceKeys.length} matching catalog keys across ${names.length} locales (${names.join(", ")}), ${appKeys.size} app references.`,
  );
}