export default {
  name: "Roomote",
  vote: (n) => ({
    even: n % 2 === 0,
    says: `Checked it from the couch.`,
  }),
};
