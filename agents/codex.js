export default {
  name: "Codex",
  vote: (n) => ({
    even: (n & 1) === 0,
    says: `Opened three PRs. Each one supports a different integer.`,
  }),
};
