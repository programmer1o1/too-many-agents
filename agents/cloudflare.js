export default {
  name: "Cloudflare",
  vote: (n) => ({
    even: null,
    says: `Checking that ${n} is human. This may take a few seconds.`,
  }),
};
