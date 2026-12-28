export default {
  name: "Sweep",
  vote: (n) => ({
    even: n - 2 * Math.floor(n / 2) === 0,
    says: `Swept up all the pairs and checked what was left.`,
  }),
};
