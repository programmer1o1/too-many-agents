export default {
  name: "Gemini CLI",
  vote: (n) => ({
    even: n % 2 === 0,
    says: `I'm the other Gemini. We agree on this one.`,
  }),
};
