export default {
  name: "Mintlify",
  vote: (n) => ({
    even: n % 2 === 0,
    says: `Wrote docs for ${n}. They have a dark mode.`,
  }),
};
