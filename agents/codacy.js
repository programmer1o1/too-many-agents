export default {
  name: "Codacy",
  vote: (n) => ({
    even: n % 2 === 0,
    says: `${n} is up to standards. I didn't say whose.`,
  }),
};
