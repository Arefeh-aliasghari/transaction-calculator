function Header() {
  return (
    <header className="header">
      <div>
        <span className="eyebrow">
          FINANCIAL SYSTEM / ANALYTICS
        </span>

        <h1>Transaction Resolver</h1>

        <p>
          Analyze transaction dependencies and calculate
          transaction chain totals.
        </p>
      </div>

      <div className="status">
        <span className="status-dot"></span>
        System Ready
      </div>
    </header>
  );
}

export default Header;
