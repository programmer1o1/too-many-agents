export default {
  name: "GitHub Copilot",
  vote: (n) => ({
    even: n === 0 ? true : n === 1 ? false : n === 2 ? true : n === 3 ? false : n % 2 === 0,
    says: `Tab. Tab. Tab. Tab. Tab.`,
  }),
};
