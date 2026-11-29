
import { useState } from "react";

import Header from "./components/Header";
import TransactionInput from "./components/TransactionInput";
import Statistics from "./components/Statistics";
import ResultsTable from "./components/ResultsTable";
import InvalidTransactions from "./components/InvalidTransactions";

import { resolveTransactions } from "./utils/transactionResolver";
import { sampleTransactions } from "./data/sampleTransactions";

import "./App.css";

function App() {
  const [input, setInput] = useState(
    JSON.stringify(sampleTransactions, null, 2)
  );

  const [output, setOutput] = useState(null);
  const [error, setError] = useState("");

  function handleProcess() {
    try {
      setError("");

      const transactions = JSON.parse(input);

      const result = resolveTransactions(transactions);

      setOutput(result);
    } catch (err) {
      setOutput(null);
      setError(err.message);
    }
  }

  function handleLoadSample() {
    setInput(
      JSON.stringify(sampleTransactions, null, 2)
    );

    setOutput(null);
    setError("");
  }

  function handleExport() {
    if (!output) return;

    const blob = new Blob(
      [JSON.stringify(output, null, 2)],
      { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "transaction-results.json";

    link.click();

    URL.revokeObjectURL(url);
  }

  return (
    <main className="app-container">
      <Header />

      <TransactionInput
        input={input}
        setInput={setInput}
        onProcess={handleProcess}
        onLoadSample={handleLoadSample}
        error={error}
      />

      {output && (
        <>
          <Statistics statistics={output.statistics} />

          <ResultsTable
            results={output.results}
            onExport={handleExport}
          />

          <InvalidTransactions
            invalid={output.invalid}
          />
        </>
      )}

      <footer className="footer">
        Transaction Resolver · React & JavaScript
      </footer>
    </main>
  );
}

export default App;
