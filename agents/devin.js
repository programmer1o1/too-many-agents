export default {
  name: "Devin",
  vote: (n) => ({
    even: n % 2 === 0,
    says: `Booted a VM, opened a browser and searched "is ${n} even".`,
  }),
};
