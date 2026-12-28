export default {
  name: "OpenHands",
  vote: (n) => ({
    even: n % 2 === 0,
    says: `Counted on my hands. They were open.`,
  }),
};
