import { useState } from "react";

function TransactionInput({
  transactions,
  setTransactions,
  onProcess,
  onLoadSample,
  error
}) {
  const [id, setId] = useState("");
  const [amount, setAmount] = useState("");
  const [referenceId, setReferenceId] = useState("");
  const [formError, setFormError] = useState("");

  function handleAdd() {
    if (!id.trim()) {
      setFormError("Please enter a Transaction ID.");
      return;
    }

    if (amount.trim() === "" || !Number.isFinite(Number(amount))) {
      setFormError("Please enter a valid amount.");
      return;
    }

    const newTransaction = {
      id: id.trim(),
      amount: Number(amount),
      referenceId: referenceId.trim() || null
    };

    setTransactions([...transactions, newTransaction]);

    setId("");
    setAmount("");
    setReferenceId("");
    setFormError("");
  }

  function handleDelete(index) {
    setTransactions(
      transactions.filter((_, i) => i !== index)
    );
  }

  return (
    <section className="panel">
      <div className="section-header">
        <div>
          <span className="section-label">INPUT DATA</span>
          <h2>Transaction Input</h2>
        </div>

        <button
          className="secondary-btn"
          onClick={onLoadSample}
        >
          Load Sample
        </button>
      </div>

      <div className="transaction-form">
        <div>
          <label>Transaction ID</label>
          <input
            type="text"
            value={id}
            onChange={(event) => setId(event.target.value)}
            placeholder="Example: A"
          />
        </div>

        <div>
          <label>Amount</label>
          <input
            type="number"
            step="any"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            placeholder="Example: 100"
          />
        </div>

        <div>
          <label>Reference ID</label>
          <input
            type="text"
            value={referenceId}
            onChange={(event) => setReferenceId(event.target.value)}
            placeholder="Example: A (optional)"
          />
        </div>

        <button
          className="secondary-btn"
          onClick={handleAdd}
        >
          Add Transaction
        </button>
      </div>

      {(formError || error) && (
        <div className="error-message">
          {formError || error}
        </div>
      )}

      <div className="transaction-list">
        <h3>Added Transactions ({transactions.length})</h3>

        {transactions.length === 0 ? (
          <p>No transactions added yet.</p>
        ) : (
          <div className="transaction-table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Amount</th>
                  <th>Reference ID</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {transactions.map((transaction, index) => (
                  <tr key={index}>
                    <td>{transaction.id}</td>
                    <td>{transaction.amount}</td>
                    <td>{transaction.referenceId ?? "—"}</td>
                    <td>
                      <button
                        className="secondary-btn"
                        onClick={() => handleDelete(index)}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <button
        className="primary-btn"
        onClick={onProcess}
        disabled={transactions.length === 0}
      >
        Resolve Transactions
      </button>
    </section>
  );
}

export default TransactionInput;
