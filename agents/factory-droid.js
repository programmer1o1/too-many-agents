export default {
  name: "Factory Droid",
  vote: (n) => ({
    even: n % 2 === 0,
    says: `Beep. Boop. ${n}. Beep.`,
  }),
};
