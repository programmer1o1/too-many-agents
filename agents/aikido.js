export default {
  name: "Aikido",
  vote: (n) => ({
    even: n / 2 === Math.trunc(n / 2),
    says: `Used the number's own weight against it.`,
  }),
};
