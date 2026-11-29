export function resolveTransactions(transactions) {
  if (!Array.isArray(transactions)) {
    throw new TypeError("Transactions must be an array.");
  }

  const nodes = new Map();
  const idCounts = new Map();
  const duplicateIds = new Set();
  const invalid = [];

  // 1. Count transaction IDs
  for (let i = 0; i < transactions.length; i++) {
    const tx = transactions[i];

    if (
      !tx ||
      typeof tx.id !== "string" ||
      tx.id.trim() === ""
    ) {
      invalid.push({
        index: i,
        transaction: tx,
        reason: "Missing or invalid transaction ID."
      });
      continue;
    }

    idCounts.set(
      tx.id,
      (idCounts.get(tx.id) || 0) + 1
    );
  }

  // 2. Find duplicate IDs
  for (const [id, count] of idCounts) {
    if (count > 1) {
      duplicateIds.add(id);
    }
  }

  // 3. Create unique nodes
  for (let i = 0; i < transactions.length; i++) {
    const tx = transactions[i];

    if (
      !tx ||
      typeof tx.id !== "string" ||
      tx.id.trim() === ""
    ) {
      continue;
    }

    if (duplicateIds.has(tx.id)) {
      invalid.push({
        index: i,
        transaction: tx,
        reason: `Duplicate transaction ID: ${tx.id}`
      });
      continue;
    }

    const reasons = [];

    if (
      typeof tx.amount !== "number" ||
      !Number.isFinite(tx.amount)
    ) {
      reasons.push("Invalid transaction amount.");
    }

    if (
      tx.referenceId !== null &&
      (
        typeof tx.referenceId !== "string" ||
        tx.referenceId.trim() === ""
      )
    ) {
      reasons.push("Invalid ReferenceId.");
    }

    nodes.set(tx.id, {
      id: tx.id,
      amount: tx.amount,
      referenceId: tx.referenceId,
      parent: null,
      children: [],
      reasons,
      total: 0,
      index: i,
      transaction: tx
    });
  }

  // 4. Build dependency graph
  for (const node of nodes.values()) {
    if (node.referenceId === null) {
      continue;
    }

    if (
      typeof node.referenceId !== "string" ||
      node.referenceId.trim() === ""
    ) {
      continue;
    }

    if (duplicateIds.has(node.referenceId)) {
      node.reasons.push(
        `Reference ${node.referenceId} is ambiguous.`
      );
      continue;
    }

    const parent = nodes.get(node.referenceId);

    if (!parent) {
      node.reasons.push(
        `Reference transaction ${node.referenceId} not found.`
      );
      continue;
    }

    node.parent = parent;
    parent.children.push(node);
  }

  // 5. Detect circular dependencies
  // 0 = unvisited, 1 = visiting, 2 = completed

  const state = new Map();

  for (const start of nodes.values()) {
    if (state.get(start.id) === 2) {
      continue;
    }

    const path = [];
    const positions = new Map();
    let current = start;

    while (current && state.get(current.id) !== 2) {
      if (positions.has(current.id)) {
        const cycleStart = positions.get(current.id);

        for (let i = cycleStart; i < path.length; i++) {
          path[i].reasons.push(
            "Circular dependency detected."
          );
        }

        break;
      }

      positions.set(current.id, path.length);
      path.push(current);
      state.set(current.id, 1);

      current = current.parent;
    }

    for (const node of path) {
      state.set(node.id, 2);
    }
  }

  // 6. Propagate invalidity to descendants
  const invalidIds = new Set();
  const queue = [];
  let head = 0;

  for (const node of nodes.values()) {
    if (node.reasons.length > 0) {
      queue.push(node);
    }
  }

  while (head < queue.length) {
    const node = queue[head++];

    if (invalidIds.has(node.id)) {
      continue;
    }

    invalidIds.add(node.id);

    for (const child of node.children) {
      child.reasons.push(
        `Ancestor transaction ${node.id} is invalid.`
      );

      queue.push(child);
    }
  }

  // 7. Collect invalid transactions
  for (const node of nodes.values()) {
    if (invalidIds.has(node.id)) {
      invalid.push({
        index: node.index,
        transaction: node.transaction,
        reason: [...new Set(node.reasons)].join(" ")
      });
    }
  }

  // 8. Find valid roots
  const roots = [];

  for (const node of nodes.values()) {
    if (
      !invalidIds.has(node.id) &&
      node.referenceId === null
    ) {
      roots.push(node);
    }
  }

  // 9. Traverse valid chains
  const order = [];
  const stack = [...roots];

  while (stack.length > 0) {
    const node = stack.pop();

    order.push(node);
    node.total = node.amount;

    for (const child of node.children) {
      if (!invalidIds.has(child.id)) {
        stack.push(child);
      }
    }
  }

  // 10. Calculate totals from children to parents
  for (let i = order.length - 1; i >= 0; i--) {
    const node = order[i];

    if (node.parent) {
      node.parent.total += node.total;
    }
  }

  // 11. Return final results
  const results = roots.map(root => ({
    rootTransaction: root.id,
    totalAmount: root.total
  }));

  return {
    results,
    invalid,
    statistics: {
      totalTransactions: transactions.length,
      validChains: results.length,
      invalidTransactions: invalid.length,
      processedTransactions: order.length
    }
  };
}
