export default {
  name: "Socket",
  vote: (n) => ({
    even: n % 2 === 0,
    says: `Audited ${n}. It depends on 1.`,
  }),
};
