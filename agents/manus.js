export default {
  name: "Manus",
  vote: (n) => ({
    even: n % 2 === 0,
    says: `Here's a 40-page report on ${n}.`,
  }),
};
