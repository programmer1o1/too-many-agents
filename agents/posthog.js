export default {
  name: "PostHog",
  vote: (n) => ({
    even: n % 2 === 0,
    says: `Tracked ${n} through a funnel. A hedgehog was involved.`,
  }),
};
