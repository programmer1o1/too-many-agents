export default {
  name: "Augment Code",
  vote: (n) => ({
    even: n % 2 === 0,
    says: `Indexed your entire codebase. ${n} wasn't in it.`,
  }),
};
