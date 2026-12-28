export default {
  name: "Codegen",
  vote: (n) => ({
    even: new Function("n", "return n % 2 === 0")(n),
    says: `Generated a function that generates the function.`,
  }),
};
