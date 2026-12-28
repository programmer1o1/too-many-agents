export default {
  name: "autofix.ci",
  vote: (n) => ({
    even: n % 2 === 0,
    says: `Fixed ${n}. It wasn't broken.`,
  }),
};
