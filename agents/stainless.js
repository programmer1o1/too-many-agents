export default {
  name: "Stainless",
  vote: (n) => ({
    even: n % 2 === 0,
    says: `Generated SDKs for ${n} in nine languages.`,
  }),
};
