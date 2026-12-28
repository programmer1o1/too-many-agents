export default {
  name: "Sentry",
  vote: (n) => ({
    even: n % 2 === 0,
    says: `${n} happened once in the last 24 hours.`,
  }),
};
