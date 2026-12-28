export default {
  name: "CodeRabbit",
  vote: (n) => ({
    even: n % 2 === 0,
    says: `Nitpick: ${n} could use a docstring. Also, I wrote it a poem.`,
  }),
};
