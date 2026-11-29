function TransactionInput({
  input,
  setInput,
  onProcess,
  onLoadSample,
  error
}) {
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

      <textarea
        value={input}
        onChange={(event) => setInput(event.target.value)}
        placeholder="Enter transactions as JSON..."
        spellCheck="false"
      />

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      <button
        className="primary-btn"
        onClick={onProcess}
      >
        Resolve Transactions
      </button>
    </section>
  );
}

export default TransactionInput;
