export default {
  name: "Dependabot",
  vote: (n) => ({
    even: (n + 1) % 2 === 0,
    says: `Bumped ${n} to ${n + 1} and checked that instead.`,
  }),
};
