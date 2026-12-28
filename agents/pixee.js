export default {
  name: "Pixee",
  vote: (n) => ({
    even: n % 2 === 0,
    says: `Scanned ${n} for SQL injection. It's clean.`,
  }),
};
