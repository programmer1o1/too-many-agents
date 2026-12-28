export default {
  name: "Seer by Sentry",
  vote: (n) => ({
    even: n % 2 === 0,
    says: `I knew you would pick ${n}.`,
  }),
};
