export default {
  name: "Bolt",
  vote: (n) => ({
    even: n % 2 === 0,
    says: `Finished before you pressed Enter.`,
  }),
};
