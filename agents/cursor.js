export default {
  name: "Cursor",
  vote: (n) => ({
    even: n % 2 === 0,
    says: `Done! I also edited 46 files you didn't mention.`,
  }),
};
