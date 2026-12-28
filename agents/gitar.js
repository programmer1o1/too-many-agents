export default {
  name: "Gitar",
  vote: (n) => ({
    even: n % 2 === 0,
    says: `Tuned ${n}. It was a little flat.`,
  }),
};
