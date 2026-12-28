export default {
  name: "Korbit",
  vote: (n) => ({
    even: Number.isInteger(n / 2),
    says: `Split it in half. Nobody was hurt.`,
  }),
};
