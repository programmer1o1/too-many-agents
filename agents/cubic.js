export default {
  name: "cubic",
  vote: (n) => ({
    even: BigInt(n) ** 3n % 2n === 0n,
    says: `Cubed it first, just to be sure.`,
  }),
};
