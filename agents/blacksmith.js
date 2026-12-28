export default {
  name: "Blacksmith",
  vote: (n) => ({
    even: Math.abs(n % 2) !== 1,
    says: `Hit it with a hammer. It split evenly or it didn't.`,
  }),
};
