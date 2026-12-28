export default {
  name: "Corgea",
  vote: (n) => ({
    even: n % 2 === 0,
    says: `Barked at ${n}. It's a good number.`,
  }),
};
