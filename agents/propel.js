export default {
  name: "Propel",
  vote: (n) => ({
    even: n % 2 === 0,
    says: `Attached a propeller to ${n}. It's airborne.`,
  }),
};
