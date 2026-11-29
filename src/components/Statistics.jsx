function Statistics({ statistics }) {
  const items = [
    {
      title: "Total Transactions",
      value: statistics.totalTransactions
    },
    {
      title: "Valid Chains",
      value: statistics.validChains
    },
    {
      title: "Invalid Transactions",
      value: statistics.invalidTransactions
    },
    {
      title: "Processed Transactions",
      value: statistics.processedTransactions
    }
  ];

  return (
    <section className="stats-grid">
      {items.map((item) => (
        <div className="stat-card" key={item.title}>
          <span>{item.title}</span>

          <strong>
            {item.value.toLocaleString()}
          </strong>
        </div>
      ))}
    </section>
  );
}

export default Statistics;
