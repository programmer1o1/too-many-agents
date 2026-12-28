export default {
  name: "Stale",
  vote: (n) => ({
    even: null,
    says: `${n} has had no recent activity and will be closed.`,
  }),
};
