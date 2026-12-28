export default {
  name: "Amazon Q",
  vote: (n) => ({
    even: n % 2 === 0,
    says: `This answer is only available in us-east-1.`,
  }),
};
