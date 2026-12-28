export default {
  name: "Promptless",
  vote: (n) => ({
    even: n % 2 === 0,
    says: `Nobody asked me, but here's my answer.`,
  }),
};
