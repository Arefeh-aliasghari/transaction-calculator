function InvalidTransactions({ invalid }) {
  return (
    <section className="panel">
      <div className="section-header">
        <div>
          <span className="section-label">VALIDATION ERRORS</span>
          <h2>Invalid Transactions</h2>
        </div>

        <span className="error-count">
          {invalid.length} Errors
        </span>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Amount</th>
              <th>Reference ID</th>
              <th>Reason</th>
            </tr>
          </thead>

          <tbody>
            {invalid.map((item, index) => (
              <tr key={`${item.index}-${index}`}>
                <td>
                  {item.transaction?.id ?? "Unknown"}
                </td>

                <td>
                  {item.transaction?.amount ?? "N/A"}
                </td>

                <td>
                  {item.transaction?.referenceId ?? "Root"}
                </td>

                <td className="error-text">
                  {item.reason}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {invalid.length === 0 && (
          <p className="empty-message">
            No invalid transactions found.
          </p>
        )}
      </div>
    </section>
  );
}

export default InvalidTransactions;
