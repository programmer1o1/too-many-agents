export default {
  name: "Bito",
  vote: (n) => ({
    even: n.toString(2).endsWith("0"),
    says: `Only read the last bit.`,
  }),
};
