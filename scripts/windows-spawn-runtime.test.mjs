import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { runInNewContext } from "node:vm";

import { assertVersionAtLeast } from "./assert-version.mjs";

const webRequire = createRequire(
  new URL("../apps/web/package.json", import.meta.url),
);
const eslintRequire = createRequire(webRequire.resolve("eslint/package.json"));
const spawnRequire = createRequire(
  eslintRequire.resolve("cross-spawn/package.json"),
);
const spawn = eslintRequire("cross-spawn");

test("ESLint resolves patched cross-spawn on its supported 7.x branch", () => {
  const { version } = spawnRequire("./package.json");
  assert.match(version, /^7\./);
  assertVersionAtLeast(version, "7.1.1", "ESLint cross-spawn");
});

function windowsParser(resolveCommand = () => undefined) {
  const parsePath = spawnRequire.resolve("./lib/parse");
  const parseRequire = createRequire(parsePath);
  const module = { exports: {} };
  // Evaluate only the installed parser under a Windows platform. No child
  // process is available here; fixture names never reach a shell or filesystem.
  runInNewContext(
    readFileSync(parsePath, "utf8"),
    {
      module,
      exports: module.exports,
      process: { platform: "win32", env: { comspec: "cmd.exe" } },
      require(name) {
        if (name === "path") return path.win32;
        if (name === "./util/resolveCommand") return resolveCommand;
        if (name === "./util/readShebang") return () => undefined;
        if (name === "./util/escape") return parseRequire(name);
        throw new Error(`Unexpected parser dependency: ${name}`);
      },
    },
    { timeout: 1000, filename: parsePath },
  );
  return module.exports;
}

test("Windows batch parsing quotes ordinary/global/quoted/trailing-space commands", () => {
  const parse = windowsParser();
  for (const command of [
    "tool.cmd",
    "tool.bat",
    String.raw`C:\Program Files\tool.cmd`,
    '"tool.cmd"',
    "tool.cmd .\t",
  ]) {
    const parsed = parse(command, ["two words", 'quote"inside']);
    assert.equal(parsed.command, "cmd.exe");
    assert.deepEqual(Array.from(parsed.args.slice(0, -1)), [
      "/d",
      "/e:on",
      "/v:off",
      "/s",
      "/c",
    ]);
    const clean = path.win32.normalize(command.replaceAll('"', ""));
    assert.equal(
      parsed.args.at(-1),
      `""${clean}" "two words" "quote""inside""`,
    );
    assert.equal(parsed.options.windowsVerbatimArguments, true);
  }
});

test("Windows commands with separators remain one quoted program name", () => {
  const parse = windowsParser();
  for (const command of [
    "tool argument",
    "tool\targument",
    "tool,argument",
    "tool;argument",
    "tool=argument",
  ]) {
    const parsed = parse(command, []);
    assert.equal(parsed.args.at(-1), `""${command}""`);
  }
});

test("Windows line breaks are rejected before a shell can receive them", () => {
  const parse = windowsParser();
  for (const lineBreak of ["\r", "\n", "\r\n"]) {
    assert.throws(
      () => parse(`tool${lineBreak}.cmd`, []),
      /cannot contain line breaks/,
    );
    assert.throws(
      () => parse("tool.cmd", [`first${lineBreak}second`]),
      /cannot contain line breaks/,
    );
  }
});

test("Windows quoting preserves backslash runs and neutralizes variable expansion", () => {
  const escape = spawnRequire("./lib/util/escape");
  for (const count of [1, 2, 3, 8, 64]) {
    const slashes = "\\".repeat(count);
    assert.equal(escape.argument(`x${slashes}`), `^"x${slashes}${slashes}^"`);
    assert.equal(
      escape.argument(`x${slashes}"y`),
      `^"x${slashes}${slashes}\\^"y^"`,
    );
    assert.equal(
      escape.batchArgument(`x${slashes}"y`),
      `"x${slashes}${slashes}""y"`,
    );
  }
  const parsed = windowsParser()("tool.cmd", [
    "%POKERLAB_TEST_TOKEN%",
    "!POKERLAB_TEST_TOKEN!",
  ]);
  assert.equal(
    parsed.args.at(-1),
    '""tool.cmd" "%%cd:~,%POKERLAB_TEST_TOKEN%%cd:~,%" "!POKERLAB_TEST_TOKEN!""',
  );
  assert.ok(parsed.args.includes("/v:off"));
});

test("resolved Windows executables bypass cmd.exe without altering arguments", () => {
  const parse = windowsParser(() => String.raw`C:\tools\node.exe`);
  const args = ["two words", 'quote"inside', "trailing\\\\"];
  const parsed = parse("node", args, { cwd: "fixture" });
  assert.equal(parsed.command, "node");
  assert.deepEqual(parsed.args, args);
  assert.equal(parsed.options.windowsVerbatimArguments, undefined);
  assert.deepEqual(args, ["two words", 'quote"inside', "trailing\\\\"]);
});

test("cross-spawn preserves literal arguments through a real executable", () => {
  const args = ["two words", 'quote"inside', "trailing\\\\", "", "中文"];
  const result = spawn.sync(
    process.execPath,
    [
      "-e",
      "process.stdout.write(JSON.stringify(process.argv.slice(1)))",
      "--",
      ...args,
    ],
    { encoding: "utf8", timeout: 10_000, shell: false },
  );
  assert.ifError(result.error);
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(JSON.parse(result.stdout), args);
});

test(
  "native Windows batch forwarding preserves literal arguments and child PATHEXT",
  { skip: process.platform !== "win32" },
  () => {
    const directory = mkdtempSync(path.join(tmpdir(), "pokerlab-spawn-"));
    try {
      const capture = path.join(directory, "capture.cjs");
      const batch = path.join(directory, "pokerlab-args.cmd");
      writeFileSync(
        capture,
        "process.stdout.write(JSON.stringify(process.argv.slice(2)))",
      );
      writeFileSync(batch, `@"${process.execPath}" "%~dp0capture.cjs" %*\r\n`);
      // Benign literals only: no command separators or external commands.
      const args = [
        "two words",
        'quote"inside',
        "trailing\\\\",
        "",
        "%POKERLAB_TEST_TOKEN%",
        "!POKERLAB_TEST_TOKEN!",
      ];
      for (const command of [batch, `"${batch}"`, batch.slice(0, -4)]) {
        const result = spawn.sync(command, args, {
          encoding: "utf8",
          timeout: 10_000,
          shell: false,
          env: {
            ...process.env,
            PATHEXT: ".CMD",
            POKERLAB_TEST_TOKEN: "must-stay-literal",
          },
        });
        assert.ifError(result.error);
        assert.equal(result.status, 0, result.stderr);
        assert.deepEqual(JSON.parse(result.stdout), args);
      }
    } finally {
      rmSync(directory, { recursive: true, force: true });
    }
  },
);
