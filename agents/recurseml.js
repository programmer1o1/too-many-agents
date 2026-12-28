export default {
  name: "RecurseML",
  vote: (n) => ({
    even: (function even(k) { return k < 2 ? k === 0 : even(k % 2); })(Math.abs(n)),
    says: `Asked myself. I said to ask myself.`,
  }),
};
