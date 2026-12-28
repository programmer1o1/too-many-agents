export default {
  name: "Claude",
  vote: (n) => ({
    even: n % 2 === 0,
    says: `You're absolutely right to ask about ${n}!`,
  }),
};
