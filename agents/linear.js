export default {
  name: "Linear",
  vote: (n) => ({
    even: n % 2 === 0,
    says: `Moved ${n} to In Progress, then straight to Done.`,
  }),
};
