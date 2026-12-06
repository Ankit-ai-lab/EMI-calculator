const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2
});

export default function EmiResult({ result }) {
  if (!result) {
    return (
      <div className="empty-result">
        <div className="empty-icon">₹</div>
        <h3>Your EMI summary will appear here</h3>
        <p>Enter your loan details and calculate your monthly payment.</p>
      </div>
    );
  }

  return (
    <div className="result-content">
      <p className="result-label">Your monthly EMI</p>
      <h2>{currency.format(result.monthlyEmi)}</h2>
      <div className="result-grid">
        <div className="result-item">
          <span>Total interest</span>
          <strong>{currency.format(result.totalInterest)}</strong>
        </div>
        <div className="result-item">
          <span>Total payment</span>
          <strong>{currency.format(result.totalPayment)}</strong>
        </div>
        <div className="result-item">
          <span>Principal amount</span>
          <strong>{currency.format(result.loanAmount)}</strong>
        </div>
        <div className="result-item">
          <span>Loan duration</span>
          <strong>{result.tenureMonths} months</strong>
        </div>
      </div>
      <div className="payment-bar" aria-label="Principal and interest split">
        <span style={{ width: `${result.principalPercentage}%` }} />
        <span style={{ width: `${100 - result.principalPercentage}%` }} />
      </div>
      <div className="legend">
        <span><i className="principal-dot" /> Principal</span>
        <span><i className="interest-dot" /> Interest</span>
      </div>
    </div>
  );
}
