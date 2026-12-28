export default {
  name: "SonarQube Cloud",
  vote: (n) => ({
    even: n % 2 === 0,
    says: `Quality gate passed. 0 new issues, 1 old number.`,
  }),
};
