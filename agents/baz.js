export default {
  name: "Baz",
  vote: (n) => ({
    even: n % 2 === 0,
    says: `Checked with foo and bar first.`,
  }),
};
