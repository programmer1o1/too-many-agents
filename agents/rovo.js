export default {
  name: "Rovo",
  vote: (n) => ({
    even: n % 2 === 0,
    says: `Created a ticket for ${n}. It has four subtasks.`,
  }),
};
