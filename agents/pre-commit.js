export default {
  name: "pre-commit.ci",
  vote: (n) => ({
    even: n % 2 === 0,
    says: `Removed trailing whitespace from ${n}.`,
  }),
};
