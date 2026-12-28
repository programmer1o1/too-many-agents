export default {
  name: "Kilo Code",
  vote: (n) => ({
    even: (n % 1000) % 2 === 0,
    says: `I only work in thousands, so I rounded and then felt bad.`,
  }),
};
