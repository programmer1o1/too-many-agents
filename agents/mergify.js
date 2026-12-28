export default {
  name: "Mergify",
  vote: (n) => ({
    even: n % 2 === 0,
    says: `Queued ${n} behind six other numbers.`,
  }),
};
