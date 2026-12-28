export default {
  name: "Strix",
  vote: (n) => ({
    even: n % 2 === 0,
    says: `Hoo? ${n}? Hoo.`,
  }),
};
