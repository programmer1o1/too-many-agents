export default {
  name: "Imgbot",
  vote: (n) => ({
    even: n % 2 === 0,
    says: `Compressed ${n}. Saved 0 bytes.`,
  }),
};
