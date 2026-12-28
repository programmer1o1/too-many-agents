export default {
  name: "Replit Agent",
  vote: (n) => ({
    even: n % 2 === 0,
    says: `Already deployed ${n} to production.`,
  }),
};
