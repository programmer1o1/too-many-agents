export default {
  name: "All Contributors",
  vote: (n) => ({
    even: n % 2 === 0,
    says: `I've put up a pull request to add ${n} as a contributor.`,
  }),
};
