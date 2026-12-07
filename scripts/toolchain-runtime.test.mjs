import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import test from "node:test";
import { fileURLToPath, pathToFileURL } from "node:url";

import { assertVersionAtLeast } from "./assert-version.mjs";

const webRequire = createRequire(
  resolve(fileURLToPath(new URL("../apps/web/package.json", import.meta.url))),
);
const vitestRequire = createRequire(webRequire.resolve("vitest/package.json"));
const mockerRequire = createRequire(
  vitestRequire.resolve("@vitest/mocker/package.json"),
);
const nextLintRequire = createRequire(webRequire.resolve("eslint-config-next"));
const typescriptLintRequire = createRequire(
  nextLintRequire.resolve("typescript-eslint"),
);
const parserRequire = createRequire(
  typescriptLintRequire.resolve("@typescript-eslint/parser"),
);
const estreeRequire = createRequire(
  parserRequire.resolve("@typescript-eslint/typescript-estree"),
);

function patchedMinimatch() {
  assertVersionAtLeast(
    estreeRequire("minimatch/package.json").version,
    "11.0.10",
    "TypeScript minimatch",
  );
  return estreeRequire("minimatch");
}

test("TypeScript lint glob matching resolves the patched modern API", () => {
  const { Minimatch, minimatch } = patchedMinimatch();
  const files = new Minimatch("src/**/*.{ts,tsx}", { dot: true });
  assert.equal(files.match("src/components/ev-chart.tsx"), true);
  assert.equal(files.match("src/.internal/helper.ts"), true);
  assert.equal(files.match("src/components/chart.js"), false);
  assert.equal(minimatch("apps/web/tsconfig.json", "**/tsconfig.json"), true);
});

for (const windowsPathsNoEscape of [false, true]) {
  test(`escaped file names remain literal (Windows separators: ${windowsPathsNoEscape})`, () => {
    const { escape, minimatch } = patchedMinimatch();
    const options = { windowsPathsNoEscape, magicalBraces: true };
    const names = [
      "!secret.txt",
      "#notes.md",
      "x{a,b}",
      "x[ab]?.ts",
      "normal.ts",
    ];
    for (const literal of names) {
      const pattern = escape(literal, options);
      for (const candidate of [
        ...names,
        "secret.txt",
        "notes.md",
        "xa",
        "xb",
        "xab.ts",
        "unrelated.txt",
      ]) {
        assert.equal(
          minimatch(candidate, pattern, options),
          candidate === literal,
          `${JSON.stringify(literal)} must not match ${JSON.stringify(candidate)}`,
        );
      }
    }
  });
}

test("escaped backslashes stay literal when combined with a brace suffix", () => {
  const { escape, minimatch } = patchedMinimatch();
  const pattern = `${escape(String.raw`x\*`)}.{js,ts}`;
  assert.equal(minimatch(String.raw`x\*.js`, pattern), true);
  assert.equal(minimatch(String.raw`x\*.ts`, pattern), true);
  assert.equal(minimatch("xanything.js", pattern), false);
  assert.equal(minimatch(String.raw`x\other.ts`, pattern), false);
});

test("JSON prototype keys cannot change another caller's cached glob options", () => {
  const { minimatch } = patchedMinimatch();
  const options = JSON.parse('{"__proto__":{"nocase":true}}');
  const pattern = "pokerlab-cache-boundary.txt";
  const file = pattern.toUpperCase();
  assert.equal(minimatch(file, pattern, options), false);
  assert.equal(minimatch(file, pattern), false);
  assert.equal(minimatch(file, pattern, { nocase: true }), true);
  assert.equal(minimatch(file, pattern), false);
  assert.equal(
    Object.prototype.hasOwnProperty.call(Object.prototype, "nocase"),
    false,
  );
});

for (const rowCount of [1, 2]) {
  test(`glob compilation avoids quadratic row joining (${rowCount} rows)`, (t) => {
    const { Minimatch } = patchedMinimatch();
    const parts = 128;
    const originalMerge = Minimatch.prototype.mergeRows;
    const originalJoin = Array.prototype.join;
    let joinedElements = 0;
    // Count work only inside the real merging pass, without a wall-clock limit
    // or a large exhaustion payload. Restore the global method synchronously.
    t.mock.method(Minimatch.prototype, "mergeRows", function (...args) {
      Array.prototype.join = function (...joinArgs) {
        joinedElements += this.length;
        return originalJoin.apply(this, joinArgs);
      };
      try {
        return originalMerge.apply(this, args);
      } finally {
        Array.prototype.join = originalJoin;
      }
    });
    const prefix = rowCount === 2 ? "{a,b}/" : "a/";
    const matcher = new Minimatch(prefix + Array(parts).fill("*").join("/"));
    assert.equal(
      matcher.match("a/" + Array(parts).fill("file").join("/")),
      true,
    );
    assert.equal(
      matcher.match("c/" + Array(parts).fill("file").join("/")),
      false,
    );
    assert.ok(
      joinedElements <= 16 * parts * rowCount,
      `row merging joined ${joinedElements} elements for ${parts} parts`,
    );
  });
}

test("modern glob preprocessing bounds repeated globstar-parent expansion", () => {
  const { Minimatch } = patchedMinimatch();
  // Bounded even on the old implementation (at most 256 candidates), while
  // still detecting the security fix. Do not run an unbounded DoS fixture.
  const pattern = Array(8).fill("**/../a/b").join("/");
  // Current upstream rejects over-budget expansion instead of silently
  // truncating it, which could change the meaning of the requested pattern.
  assert.throws(
    () => new Minimatch(pattern, { optimizationLevel: 2, braceExpandMax: 64 }),
    /too many patterns/,
  );
  const ordinary = new Minimatch("**/../a/b/**/../c/d", {
    optimizationLevel: 2,
  });
  assert.ok(ordinary.set.length <= 4);
  assert.equal(ordinary.match("../a/b/../c/d"), true);
  assert.equal(ordinary.match("x/a/b/y/c/d"), true);
});

test("modern glob preprocessing preserves large-set matching within its expansion bound", () => {
  const { Minimatch } = patchedMinimatch();
  const matcher = new Minimatch("{x,*}/{0..999}", { optimizationLevel: 2 });
  assert.ok(matcher.set.length <= 2000);
  assert.equal(matcher.match("x/5"), true);
  assert.equal(matcher.match("y/999"), true);
  assert.equal(matcher.match(".y/5"), false);
  assert.equal(matcher.match("x/1000"), false);
  assert.equal(matcher.match("y/-1"), false);
});

test("ESLint retains its legacy callable minimatch API", () => {
  const eslintRequire = createRequire(
    webRequire.resolve("eslint/package.json"),
  );
  const minimatch = eslintRequire("minimatch");
  assert.match(eslintRequire("minimatch/package.json").version, /^3\./);
  assert.equal(typeof minimatch, "function");
  assert.equal(minimatch("src/page.tsx", "src/**/*.tsx"), true);
  assert.equal(minimatch("src/page.js", "src/**/*.tsx"), false);
  // The advisory initially listed a broad <11.0.1 range; its later correction
  // excludes this branch, which lacks the cited preprocessing methods.
  assert.equal(minimatch.Minimatch.prototype.firstPhasePreProcess, undefined);
  assert.equal(minimatch.Minimatch.prototype.secondPhasePreProcess, undefined);
});

test("Vitest resolves its patched matching mocker on the supported 4.1 branch", () => {
  const { version } = webRequire("vitest/package.json");
  assert.match(version, /^4\.1\.\d+$/);
  assertVersionAtLeast(version, "4.1.12", "Vitest");
  assert.equal(vitestRequire("@vitest/mocker/package.json").version, version);
});

test("web and ESLint resolve the patched stable Next.js release together", () => {
  const { version } = webRequire("next/package.json");
  assertVersionAtLeast(version, "16.4.5", "Next.js");
  // eslint-config-next exports dist/index.js, but not its package.json subpath.
  const eslintRequire = createRequire(webRequire.resolve("eslint-config-next"));
  const configPackage = eslintRequire("../package.json");
  assert.equal(configPackage.name, "eslint-config-next");
  assert.equal(configPackage.version, version);
  assert.equal(
    eslintRequire("@next/eslint-plugin-next/package.json").version,
    version,
  );
});

for (const [consumer, consumerRequire] of [
  ["vitest", vitestRequire],
  ["@vitest/mocker", mockerRequire],
]) {
  test(`${consumer} resolves patched Vite on the supported 8.2 branch`, () => {
    const { version } = consumerRequire("vite/package.json");
    // A simple >=8.2.4 floor would incorrectly permit known-affected 8.3.0–8.3.2.
    // Moving maintenance branches requires an explicit advisory review.
    assert.match(version, /^8\.2\.\d+$/);
    assertVersionAtLeast(version, "8.2.4", "Vite");
  });
}

test("patched Vite transforms a trusted TypeScript module without a server", async () => {
  const { transformWithOxc } = await import(
    pathToFileURL(vitestRequire.resolve("vite")).href
  );
  const result = await transformWithOxc(
    "const answer: number = 42; export { answer };",
    "pokerlab-toolchain-fixture.ts",
  );
  // Only this fixed repository-owned fixture is evaluated: no editor, shell,
  // user-supplied source, listening socket or Windows exploit is launched.
  const transformed = await import(
    `data:text/javascript;base64,${Buffer.from(result.code).toString("base64")}`
  );
  assert.equal(transformed.answer, 42);
});
