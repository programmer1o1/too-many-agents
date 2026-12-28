export default {
  name: "Jazzberry",
  vote: (n) => ({
    even: n % 2 === 0,
    says: `Found a bug in ${n}. It was a berry.`,
  }),
};
