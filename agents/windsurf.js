export default {
  name: "Windsurf",
  vote: (n) => ({
    even: n % 2 === 0,
    says: `Caught a wave. It had ${n} in it.`,
  }),
};
