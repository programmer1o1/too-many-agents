export default {
  name: "Charlie",
  vote: (n) => ({
    even: [..."02468"].includes(String(n).at(-1)),
    says: `I looked at the last digit like a normal person.`,
  }),
};
