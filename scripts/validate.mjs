import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const rawBase = "https://raw.githubusercontent.com/Famulor-SI/examples/main";
const cliPackage = "famulor@0.1.25";
const apiBase = "http://127.0.0.1:1";
const catalog = readFileSync(join(root, "README.md"), "utf8");
const configDir = mkdtempSync(join(tmpdir(), "famulor-examples-"));
const cliEnv = {
  ...process.env,
  FAMULOR_API_KEY: "fam_local_fixture_only",
  FAMULOR_BASE_URL: apiBase,
  FAMULOR_CONFIG_DIR: configDir,
  FAMULOR_PROFILE: "default",
  FAMULOR_BANNER: "off",
  FORCE_COLOR: "0",
};

const names = new Set();
let count = 0;

function validateImport(filename, source, payload) {
  const request = spawnSync(
    "famulor",
    ["create-assistant", "--input", "-", "--dry-run", "--output", "json"],
    { cwd: root, env: cliEnv, input: source, encoding: "utf8", timeout: 45_000 },
  );
  if (request.error) throw request.error;
  assert.equal(request.status, 0, `${filename}\n${request.stderr}`);
  const { method, url, body } = JSON.parse(request.stdout);
  assert.equal(method, "POST", filename);
  assert.equal(url, `${apiBase}/api/v1/assistants`, filename);
  assert.deepEqual(body, payload, filename);
}

try {
  const assistants = readdirSync(join(root, "assistants"), { withFileTypes: true })
    .filter((entry) => entry.isDirectory());
  assert(assistants.length > 0, "Add at least one example");

  for (const { name: slug } of assistants) {
    const directory = `assistants/${slug}`;
    const readme = readFileSync(join(root, directory, "README.md"), "utf8");
    assert(catalog.includes(`(${directory}/)`), `Catalog link missing for ${slug}`);
    assert(readme.includes(`--data-binary @${directory}/assistant.json`), `REST import missing for ${slug}`);

    for (const [locale, suffix] of [["en", ""], ["de", ".de"]]) {
      const filename = `${directory}/assistant${suffix}.json`;
      const prompt = join(root, directory, `prompt${suffix}.md`);
      if (locale === "de" && !existsSync(join(root, filename)) && !existsSync(prompt)) continue;
      assert(readme.includes(`${rawBase}/${filename}`), `CLI file URL missing for ${filename}`);
      assert(readme.includes(`${cliPackage} create-assistant --input -`), `CLI import missing for ${filename}`);

      const source = readFileSync(join(root, filename), "utf8");
      const payload = JSON.parse(source);
      assert(payload.name?.trim(), `Name missing for ${filename}`);
      assert(!names.has(payload.name), `Duplicate example name: ${payload.name}`);
      names.add(payload.name);
      assert.equal(payload.primary_language, locale, filename);
      assert(payload.first_message?.trim(), `Greeting missing for ${filename}`);
      assert(payload.system_prompt?.trim(), `Prompt missing for ${filename}`);
      assert.equal(payload.system_prompt, readFileSync(prompt, "utf8").trim(), filename);
      validateImport(filename, source, payload);
      console.log(`Validated ${filename}`);
      count += 1;
    }
  }
  console.log(`Validated ${count} assistant import payloads.`);
} finally {
  rmSync(configDir, { recursive: true, force: true });
}
