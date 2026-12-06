import "./AmortizationTable.css";

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0
});

export default function AmortizationTable({ schedule }) {
  if (!schedule?.length) return null;

  return (
    <section className="amortization-section">
      <div className="amortization-heading">
        <div>
          <h2>Loan Amortization Schedule</h2>
          <p>Year-wise breakdown of your loan repayment</p>
        </div>
        <span>{schedule.length} {schedule.length === 1 ? "period" : "periods"}</span>
      </div>
      <div className="amortization-table-wrap">
        <table className="amortization-table">
          <thead>
            <tr>
              <th>Year</th>
              <th>Opening Balance</th>
              <th>EMI Paid</th>
              <th>Interest Paid</th>
              <th>Principal Paid</th>
              <th>Closing Balance</th>
            </tr>
          </thead>
          <tbody>
            {schedule.map((row) => (
              <tr key={row.year}>
                <td>
                  {row.year}
                  {row.periodMonths < 12 && <small>{row.periodMonths} months</small>}
                </td>
                <td>{currency.format(row.openingBalance)}</td>
                <td>{currency.format(row.emiPaid)}</td>
                <td>{currency.format(row.interestPaid)}</td>
                <td>{currency.format(row.principalPaid)}</td>
                <td>{currency.format(row.closingBalance)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
