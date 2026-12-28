export default {
  name: "Greptile",
  vote: (n) => ({
    even: n % 2 === 0,
    says: `Confidence score: 5/5. Reptiles are never wrong.`,
  }),
};
