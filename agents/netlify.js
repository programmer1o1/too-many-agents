export default {
  name: "Netlify",
  vote: (n) => ({
    even: n % 2 === 0,
    says: `Deployed ${n} right after Vercel did. It's not a competition.`,
  }),
};
