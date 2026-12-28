export default {
  name: "Capy",
  vote: (n) => ({
    even: n % 2 === 0,
    says: `A capybara sat next to ${n}. They're friends now.`,
  }),
};
