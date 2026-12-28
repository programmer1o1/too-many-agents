export default {
  name: "LlamaPReview",
  vote: (n) => ({
    even: n % 2 === 0,
    says: `The llama looked at ${n} and chewed thoughtfully.`,
  }),
};
