export default {
  name: "Vercel",
  vote: (n) => ({
    even: n % 2 === 0,
    says: `Your number is ready! Preview: ${n}.`,
  }),
};
