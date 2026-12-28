export default {
  name: "ZeroPath",
  vote: (n) => ({
    even: n % 2 === 0,
    says: `Found zero paths where ${n} changes its mind.`,
  }),
};
