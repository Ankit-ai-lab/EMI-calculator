export const calculateEmi = ({ loanAmount, annualInterestRate, tenure, tenureUnit }) => {
  const amount = Number(loanAmount);
  const rate = Number(annualInterestRate);
  const duration = Number(tenure);
  if (!Number.isFinite(amount) || amount <= 0 || amount > 1000000000) throw new Error("Loan amount must be between ₹1 and ₹100 crore.");
  if (!Number.isFinite(rate) || rate < 0 || rate > 100) throw new Error("Interest rate must be between 0% and 100%.");
  if (!Number.isInteger(duration) || duration <= 0 || !["years", "months"].includes(tenureUnit)) throw new Error("Enter a valid loan tenure.");
  const tenureMonths = tenureUnit === "years" ? duration * 12 : duration;
  if (tenureMonths > 1200) throw new Error("Tenure cannot exceed 1,200 months.");
  const round = (value) => Number(value.toFixed(2));
  const monthlyRate = rate / 1200;
  const monthlyEmi = round(monthlyRate === 0 ? amount / tenureMonths : amount * monthlyRate * (1 + monthlyRate) ** tenureMonths / ((1 + monthlyRate) ** tenureMonths - 1));
  const amortizationSchedule = [];
  let balance = amount;
  for (let month = 1; month <= tenureMonths; month += 1) {
    const interest = round(balance * monthlyRate);
    const payment = month === tenureMonths ? round(balance + interest) : Math.min(monthlyEmi, round(balance + interest));
    const principal = round(payment - interest);
    balance = Math.max(0, round(balance - principal));
    const index = Math.floor((month - 1) / 12);
    if (!amortizationSchedule[index]) amortizationSchedule[index] = { year: index + 1, periodMonths: 0, openingBalance: index === 0 ? amount : amortizationSchedule[index - 1].closingBalance, emiPaid: 0, interestPaid: 0, principalPaid: 0, closingBalance: 0 };
    const row = amortizationSchedule[index];
    row.periodMonths += 1;
    row.emiPaid = round(row.emiPaid + payment);
    row.interestPaid = round(row.interestPaid + interest);
    row.principalPaid = round(row.principalPaid + principal);
    row.closingBalance = balance;
  }
  const totalPayment = round(amortizationSchedule.reduce((sum, row) => sum + row.emiPaid, 0));
  return { loanAmount: amount, tenureMonths, monthlyEmi, totalPayment, totalInterest: round(totalPayment - amount), principalPercentage: Number((amount / totalPayment * 100).toFixed(2)), amortizationSchedule };
};
