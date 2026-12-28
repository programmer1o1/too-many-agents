export default {
  name: "Gitpod",
  vote: (n) => ({
    even: n % 2 === 0,
    says: `Started a whole workspace just to look at ${n}.`,
  }),
};
