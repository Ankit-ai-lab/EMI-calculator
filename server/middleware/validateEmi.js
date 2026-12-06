const validateEmi = (req, res, next) => {
  const { loanAmount, annualInterestRate, tenure, tenureUnit } = req.body || {};
  const amount = Number(loanAmount);
  const rate = Number(annualInterestRate);
  const duration = Number(tenure);

  if (loanAmount === undefined || loanAmount === "" || !Number.isFinite(amount) || amount <= 0 || amount > 1000000000) {
    return res.status(400).json({ success: false, message: "Loan amount must be greater than 0 and no more than ₹100 crore." });
  }
  if (annualInterestRate === undefined || annualInterestRate === "" || !Number.isFinite(rate) || rate < 0 || rate > 100) {
    return res.status(400).json({ success: false, message: "Annual interest rate must be between 0% and 100%." });
  }
  if (tenure === undefined || tenure === "" || !Number.isInteger(duration) || duration <= 0) {
    return res.status(400).json({ success: false, message: "Tenure must be a positive whole number." });
  }
  if (!["years", "months"].includes(tenureUnit)) {
    return res.status(400).json({ success: false, message: "Tenure unit must be years or months." });
  }

  const months = tenureUnit === "years" ? duration * 12 : duration;
  if (months > 1200) {
    return res.status(400).json({ success: false, message: "Tenure cannot exceed 1,200 months." });
  }

  req.emiInput = { loanAmount: amount, annualInterestRate: rate, tenure: duration, tenureUnit };
  next();
};

export default validateEmi;
