
import test from "node:test";
import assert from "node:assert/strict";

import { resolveTransactions } from "../src/utils/transactionResolver.js";

test("Calculate correct totals", () => {
  const transactions = [
    { id: "A", amount: 100, referenceId: null },
    { id: "B", amount: 50, referenceId: "A" },
    { id: "C", amount: -20, referenceId: "B" },
    { id: "D", amount: 200, referenceId: null },
    { id: "E", amount: -30, referenceId: "A" },
    { id: "F", amount: 10, referenceId: "C" },
    { id: "G", amount: 40, referenceId: "D" }
  ];

  const result = resolveTransactions(transactions);

  assert.deepEqual(result.results, [
    { rootTransaction: "A", totalAmount: 110 },
    { rootTransaction: "D", totalAmount: 240 }
  ]);
});

test("Handle circular dependencies", () => {
  const transactions = [
    { id: "A", amount: 100, referenceId: "B" },
    { id: "B", amount: 50, referenceId: "A" },
    { id: "C", amount: 20, referenceId: "A" },
    { id: "D", amount: 200, referenceId: null }
  ];

  const result = resolveTransactions(transactions);

  assert.equal(result.invalid.length, 3);
  assert.equal(result.results[0].rootTransaction, "D");
  assert.equal(result.results[0].totalAmount, 200);
});

test("Handle missing references", () => {
  const transactions = [
    { id: "A", amount: 100, referenceId: "X" },
    { id: "B", amount: 50, referenceId: "A" }
  ];

  const result = resolveTransactions(transactions);

  assert.equal(result.invalid.length, 2);
});

test("Handle duplicate IDs", () => {
  const transactions = [
    { id: "A", amount: 100, referenceId: null },
    { id: "A", amount: 50, referenceId: null },
    { id: "B", amount: 20, referenceId: "A" },
    { id: "C", amount: 30, referenceId: null }
  ];

  const result = resolveTransactions(transactions);

  assert.equal(result.invalid.length, 3);
  assert.equal(result.results[0].totalAmount, 30);
});

test("Invalid chains do not affect valid chains", () => {
  const transactions = [
    { id: "A", amount: 100, referenceId: "X" },
    { id: "B", amount: 50, referenceId: "A" },
    { id: "C", amount: 200, referenceId: null },
    { id: "D", amount: 30, referenceId: "C" }
  ];

  const result = resolveTransactions(transactions);

  assert.equal(result.invalid.length, 2);
  assert.equal(result.results[0].totalAmount, 230);
});

test("Handle empty input", () => {
  const result = resolveTransactions([]);

  assert.equal(result.results.length, 0);
  assert.equal(result.invalid.length, 0);
});

test("Handle very deep dependencies", () => {
  const transactions = [];

  for (let i = 0; i < 100000; i++) {
    transactions.push({
      id: `T${i}`,
      amount: 1,
      referenceId: i === 0 ? null : `T${i - 1}`
    });
  }

  const result = resolveTransactions(transactions);

  assert.equal(result.results.length, 1);
  assert.equal(result.results[0].totalAmount, 100000);
});
