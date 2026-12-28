import assert from "node:assert/strict";
import test from "node:test";
import { askEveryone, loadAgents } from "./index.js";

test("the committee somehow gets it right", async () => {
  for (const n of [...Array(101).keys(), -1, -2, -7, Number.MAX_SAFE_INTEGER, Number.MIN_SAFE_INTEGER]) {
    assert.equal((await askEveryone(n)).even, n % 2 === 0, `wrong about ${n}`);
  }
});

test("every agent shows up and has something to say", async () => {
  const agents = await loadAgents();
  assert.equal(agents.length, 53);
  for (const agent of agents) {
    const { even, says } = agent.vote(7);
    assert.ok([true, false, null].includes(even), agent.name);
    assert.ok(says.length > 0, agent.name);
  }
});

test("Dependabot is always wrong", async () => {
  const dependabot = (await loadAgents()).find((a) => a.name === "Dependabot");
  for (const n of [0, 1, 2, 7, 100]) {
    assert.notEqual(dependabot.vote(n).even, n % 2 === 0);
  }
});

test("only whole numbers are allowed in the meeting", async () => {
  await assert.rejects(askEveryone(1.5), TypeError);
  await assert.rejects(askEveryone("7"), TypeError);
});
