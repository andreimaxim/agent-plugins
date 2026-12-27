import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { parse } from "yaml";
import { claudePath } from "./claude.ts";
import * as Kit from "./kit.ts";

const claude = join(Kit.kitRoot, claudePath);
const agy = join(Kit.kitRoot, "plugins/antigravity");
const read = (file: string) => readFileSync(file, "utf8");

test("only the native Antigravity package is visible to bulk install", () => {
  const root = join(Kit.kitRoot, "plugins");
  const visible = readdirSync(root).filter(dir => ["plugin.json", ".claude-plugin/plugin.json"]
    .some(file => existsSync(join(root, dir, file))));
  assert.deepEqual(visible, ["antigravity"]);
  const catalog = JSON.parse(read(join(Kit.kitRoot, ".claude-plugin/marketplace.json")));
  assert.deepEqual(catalog.plugins, [{ name: "agent-kit", source: "./plugins/claude/agent-kit" }]);
  for (const file of [join(claude, ".claude-plugin/plugin.json"), join(agy, "plugin.json")]) {
    assert.equal(JSON.parse(read(file)).version, Kit.version);
  }
});

test("all packages ship the same skills and references with native dispatch", () => {
  for (const [dir, reviewer, workflow, profile] of [
    [claude, "agent-kit:reviewer", "agent-kit:workflow", "the absolute path to"],
    [agy, "am-reviewer", "workflow", "the contents of"],
  ]) {
    const skills = join(dir, "skills");
    assert.deepEqual(readdirSync(skills).sort(), Kit.skillNames);
    for (const name of Kit.skillNames) {
      const text = read(join(skills, name, "SKILL.md"));
      assert.doesNotMatch(text, /\{\{/);
      if (name === "shaping") {
        assert.ok(text.includes(`start with ${workflow}.`));
        assert.ok(text.includes(`\`${reviewer}\` ${profile} [plan-review.md]`));
      }
      if (name === "reviewing-changes") {
        assert.ok(text.includes(`\`${reviewer}\``));
        if (dir === claude) {
          assert.match(text, /Launch one fresh `agent-kit:reviewer` in parallel for each review profile/);
          assert.match(text, /the absolute path to its profile/);
        } else {
          assert.match(text, /Include the contents of that profile/);
        }
      }
      for (const [, ref] of text.matchAll(/\]\((references\/[^)]+)\)/g)) {
        assert.ok(existsSync(join(skills, name, ref)), ref);
      }
    }
  }
  assert.equal(existsSync(join(claude, "hooks")), false);
  assert.deepEqual(readdirSync(join(claude, "agents")).sort(), Kit.agentNames.map(name => `${name}.md`));
  for (const agent of Kit.agents()) {
    const text = read(join(agy, "agents", `${agent.name}.md`));
    const meta = parse(text.split("---\n")[1]);
    assert.equal(meta.name, `am-${agent.name}`);
    assert.equal(meta.subagent, true);
    assert.equal(meta.model, "inherit");
    assert.ok(text.endsWith(agent.prompt));

    const native = read(join(claude, "agents", `${agent.name}.md`));
    assert.deepEqual(parse(native.split("---\n")[1]), {
      name: agent.name, description: agent.description, model: "opus", effort: "medium",
      ...(agent.name === "writer" ? { tools: "Read, Glob, Grep" } : {}),
    });
    assert.ok(native.endsWith(`---\n\n${agent.prompt}`));
  }
});
