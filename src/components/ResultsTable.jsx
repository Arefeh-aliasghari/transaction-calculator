function ResultsTable({ results, onExport }) {
  return (
    <section className="panel">
      <div className="section-header">
        <div>
          <span className="section-label">SUCCESSFUL CHAINS</span>
          <h2>Valid Transaction Chains</h2>
        </div>

        <button
          className="secondary-btn"
          onClick={onExport}
        >
          Export JSON
        </button>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Root Transaction</th>
              <th>Total Amount</th>
            </tr>
          </thead>

          <tbody>
            {results.map((item) => (
              <tr key={item.rootTransaction}>
                <td>{item.rootTransaction}</td>

                <td className="success-text">
                  {item.totalAmount.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {results.length === 0 && (
          <p className="empty-message">
            No valid transaction chains found.
          </p>
        )}
      </div>
    </section>
  );
}

export default ResultsTable;
