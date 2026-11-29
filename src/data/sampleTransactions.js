export const sampleTransactions = [
  {
    id: "A",
    amount: 100,
    referenceId: null
  },
  {
    id: "B",
    amount: 50,
    referenceId: "A"
  },
  {
    id: "C",
    amount: -20,
    referenceId: "B"
  },
  {
    id: "D",
    amount: 200,
    referenceId: null
  },
  {
    id: "E",
    amount: -30,
    referenceId: "A"
  },
  {
    id: "F",
    amount: 10,
    referenceId: "C"
  },
  {
    id: "G",
    amount: 40,
    referenceId: "D"
  }
];
