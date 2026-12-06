
# Loan EMI Calculator

A frontend-only loan EMI calculator built with **React and Vite**. Enter a loan amount, annual interest rate, and tenure in years or months to calculate monthly EMI, total interest, and total repayment. A year-wise amortization schedule shows how each payment reduces the outstanding loan.

## Screenshots

### EMI Calculator

![Loan EMI Calculator](client/public/image.png)

### Loan Amortization Schedule

![Loan Amortization Schedule](client/public/image1.png)

## Features

- Monthly EMI, total interest, and total payment calculation
- Tenure input in years or months
- Year-wise opening balance, EMI paid, interest paid, principal paid, and closing balance
- Partial final year support (150 months = 12 years + 6 months)
- Frontend input validation and zero-interest loan support
- Responsive layout with horizontally scrollable schedule
- No backend or database required

## Tech Stack

- React
- Vite
- JavaScript
- CSS

## Run Locally

Requires Node.js 18 or later.

```bash
cd client
npm install
npm run dev
```

Open the local URL shown by Vite, usually `http://localhost:5173`.

## Production Build

```bash
cd client
npm run build
```

## Validation Rules

- Loan amount must be greater than zero and no more than ₹100 crore.
- Annual interest rate must be between 0% and 100%.
- Tenure must be a positive whole number and cannot exceed 1,200 months.
- Empty or invalid values display an error message.

## EMI Formula

\[
EMI = \frac{P \times R \times (1+R)^N}{(1+R)^N-1}
\]

Where:

- `P` = Principal loan amount
- `R` = Monthly interest rate (annual rate / 12 / 100)
- `N` = Number of monthly installments

For zero interest, EMI = `P / N`.

## Project Structure

```text
loan-emi-calculator/
└── client/
    ├── public/
    │   ├── image.png
    │   └── image1.png
    └── src/
        ├── components/
        │   ├── AmortizationTable.jsx
        │   ├── AmortizationTable.css
        │   ├── EmiForm.jsx
        │   └── EmiResult.jsx
        ├── services/
        │   └── emiService.js
        ├── App.jsx
        ├── main.jsx
        └── index.css
```

## Note

The calculator provides an estimate. Actual lender calculations may vary due to fees, payment dates, and rounding policies.