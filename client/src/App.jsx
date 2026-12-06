import { useState } from "react";
import EmiForm from "./components/EmiForm";
import EmiResult from "./components/EmiResult";
import AmortizationTable from "./components/AmortizationTable";
import { calculateEmi } from "./services/emiService";

export default function App() {
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCalculate = async (values) => {
    setError("");
    setLoading(true);
    try {
      const data = await calculateEmi({
        loanAmount: Number(values.amount),
        annualInterestRate: Number(values.interestRate),
        tenure: Number(values.tenure),
        tenureUnit: values.tenureUnit,
      });
      setResult(data);
    } catch (err) {
      setResult(null);
      setError(
        err.response?.data?.message ||
          err.message ||
          "Unable to calculate EMI.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="/">
          <span className="brand-icon">₹</span>
          <span>
            EMI<span className="brand-light">wise</span>
          </span>
        </a>
        <span className="topbar-note">Created By Ankit Gupta</span>
      </header>
      <section className="intro">
        <span className="eyebrow">PLAN YOUR FINANCES</span>
        <h1>Loan EMI Calculator</h1>
        <p>Know your monthly payments before you make a borrowing decision.</p>
      </section>
      <section className="calculator-layout">
        <div className="panel input-panel">
          <div className="panel-heading">
            <div>
              <h2>Loan details</h2>
              <p>Enter the details of your loan</p>
            </div>
            <span className="heading-icon">⌁</span>
          </div>
          <EmiForm onCalculate={handleCalculate} loading={loading} />
          {error && <p className="error api-error">{error}</p>}
        </div>
        <div className="panel result-panel">
          <div className="panel-heading">
            <div>
              <h2>EMI breakdown</h2>
              <p>Your estimated repayment summary</p>
            </div>
            <span className="heading-icon">↗</span>
          </div>
          <EmiResult result={result} />
        </div>
      </section>
      {result && <AmortizationTable schedule={result.amortizationSchedule} />}
      <footer>
        EMIwise · Estimates are for planning purposes and may differ from lender
        calculations.
      </footer>
    </main>
  );
}
