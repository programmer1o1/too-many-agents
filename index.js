import { readdir } from "node:fs/promises";

const agentsDir = new URL("./agents/", import.meta.url);

export async function loadAgents() {
  const files = (await readdir(agentsDir)).filter((f) => f.endsWith(".js")).sort();
  const modules = await Promise.all(files.map((f) => import(new URL(f, agentsDir).href)));
  return modules.map((m) => m.default);
}

export async function askEveryone(n) {
  if (!Number.isSafeInteger(n)) {
    throw new TypeError("The agents only do whole numbers.");
  }
  const votes = (await loadAgents()).map((agent) => ({ name: agent.name, ...agent.vote(n) }));
  const count = (value) => votes.filter((v) => v.even === value).length;
  const yes = count(true);
  const no = count(false);
  return { even: yes > no, yes, no, abstained: count(null), votes };
}
