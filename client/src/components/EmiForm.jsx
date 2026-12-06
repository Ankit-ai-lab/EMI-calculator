import { useState } from "react";

const initialValues = {
  amount: "500000",
  interestRate: "10",
  tenure: "5",
  tenureUnit: "years"
};

export default function EmiForm({ onCalculate, loading }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  const update = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  };

  const validate = () => {
    const next = {};
    const amount = Number(values.amount);
    const rate = Number(values.interestRate);
    const tenure = Number(values.tenure);

    if (!values.amount || !Number.isFinite(amount) || amount <= 0 || amount > 1000000000) {
      next.amount = "Enter an amount between ₹1 and ₹100 crore.";
    }
    if (values.interestRate === "" || !Number.isFinite(rate) || rate < 0 || rate > 100) {
      next.interestRate = "Enter an annual rate between 0% and 100%.";
    }
    if (!values.tenure || !Number.isInteger(tenure) || tenure <= 0) {
      next.tenure = "Enter a positive whole number.";
    }
    if (values.tenureUnit === "years" && tenure > 100) {
      next.tenure = "Tenure cannot exceed 100 years.";
    }
    if (values.tenureUnit === "months" && tenure > 1200) {
      next.tenure = "Tenure cannot exceed 1,200 months.";
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = (event) => {
    event.preventDefault();
    if (validate()) onCalculate(values);
  };

  const reset = () => {
    setValues(initialValues);
    setErrors({});
  };

  return (
    <form className="calculator-form" onSubmit={submit} noValidate>
      <div className="field">
        <label htmlFor="amount">Loan amount</label>
        <div className="input-wrap">
          <span className="input-prefix">₹</span>
          <input id="amount" name="amount" type="number" min="1" step="any" value={values.amount} onChange={update} placeholder="Enter loan amount" />
        </div>
        {errors.amount && <small className="error">{errors.amount}</small>}
      </div>

      <div className="field">
        <label htmlFor="interestRate">Annual interest rate</label>
        <div className="input-wrap">
          <input id="interestRate" name="interestRate" type="number" min="0" max="100" step="any" value={values.interestRate} onChange={update} placeholder="e.g. 10" />
          <span className="input-suffix">%</span>
        </div>
        {errors.interestRate && <small className="error">{errors.interestRate}</small>}
      </div>

      <div className="field">
        <label htmlFor="tenure">Loan tenure</label>
        <div className="tenure-row">
          <input id="tenure" name="tenure" type="number" min="1" step="1" value={values.tenure} onChange={update} placeholder="Enter tenure" />
          <select name="tenureUnit" value={values.tenureUnit} onChange={update} aria-label="Tenure unit">
            <option value="years">Years</option>
            <option value="months">Months</option>
          </select>
        </div>
        {errors.tenure && <small className="error">{errors.tenure}</small>}
      </div>

      <div className="form-actions">
        <button className="primary-button" type="submit" disabled={loading}>
          {loading ? "Calculating..." : "Calculate EMI"}
        </button>
        <button className="secondary-button" type="button" onClick={reset}>Reset</button>
      </div>
    </form>
  );
}
