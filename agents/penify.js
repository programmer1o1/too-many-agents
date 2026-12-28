export default {
  name: "Penify",
  vote: (n) => ({
    even: n % 2 === 0,
    says: `Wrote a docstring for ${n}. It's longer than the function.`,
  }),
};
