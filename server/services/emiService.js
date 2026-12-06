const round = (value) => Number(value.toFixed(2));

export const calculateLoan = ({ loanAmount, annualInterestRate, tenure, tenureUnit }) => {
  const tenureMonths = tenureUnit === "years" ? tenure * 12 : tenure;
  const monthlyRate = annualInterestRate / 1200;
  const monthlyEmi = round(monthlyRate === 0
    ? loanAmount / tenureMonths
    : loanAmount * monthlyRate * (1 + monthlyRate) ** tenureMonths /
      ((1 + monthlyRate) ** tenureMonths - 1));

  const amortizationSchedule = [];
  let balance = loanAmount;

  for (let month = 1; month <= tenureMonths; month += 1) {
    const interestPaid = round(balance * monthlyRate);
    const emiPaid = month === tenureMonths
      ? round(balance + interestPaid)
      : Math.min(monthlyEmi, round(balance + interestPaid));
    const principalPaid = round(emiPaid - interestPaid);
    balance = Math.max(0, round(balance - principalPaid));
    const index = Math.floor((month - 1) / 12);

    if (!amortizationSchedule[index]) {
      amortizationSchedule[index] = {
        year: index + 1,
        periodMonths: 0,
        openingBalance: index === 0 ? loanAmount : amortizationSchedule[index - 1].closingBalance,
        emiPaid: 0,
        interestPaid: 0,
        principalPaid: 0,
        closingBalance: 0
      };
    }

    const row = amortizationSchedule[index];
    row.periodMonths += 1;
    row.emiPaid = round(row.emiPaid + emiPaid);
    row.interestPaid = round(row.interestPaid + interestPaid);
    row.principalPaid = round(row.principalPaid + principalPaid);
    row.closingBalance = balance;
  }

  const totalPayment = round(amortizationSchedule.reduce((sum, row) => sum + row.emiPaid, 0));

  return {
    loanAmount,
    annualInterestRate,
    tenureMonths,
    monthlyEmi,
    totalInterest: round(totalPayment - loanAmount),
    totalPayment,
    principalPercentage: Number((loanAmount / totalPayment * 100).toFixed(2)),
    amortizationSchedule
  };
};
