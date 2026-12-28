export default {
  name: "Codecov",
  vote: (n) => ({
    even: n % 2 === 0,
    says: `Parity coverage is 50%. The other half is odd.`,
  }),
};
