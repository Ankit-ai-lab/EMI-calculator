# Loan EMI Calculator

A full-stack loan EMI calculator built with React, Vite, Node.js and Express. React collects loan details and displays the results. The backend performs EMI calculations, validates requests and generates the yearly amortization schedule.


### EMI Calculator

![Loan EMI Calculator](client/public/image.png)

### Loan Amortization Schedule

![Loan Amortization Schedule](client/public/image1.png)

## Features

- Loan amount, annual interest rate and tenure inputs
- Tenure in years or months
- Frontend and server-side input validation
- Monthly EMI, total interest and total payment
- Year-wise opening balance, EMI paid, interest, principal and closing balance
- Partial final year support (150 months = 12 years + 6 months)
- Zero-interest loan support
- Responsive interface
- Stateless API; no database or login required

## Tech stack

React, Vite, Axios, CSS, Node.js and Express.

## Run locally

Requires Node.js 18 or later.

### Backend

```bash
cd server
npm install
```

Copy `.env.example` to `.env` if you need to change the defaults.

```bash
npm run dev
```

Backend health check: `http://localhost:5000/api/health`

### Frontend

Open a second terminal:

```bash
cd client
npm install
npm run dev
```

Open the Vite URL, usually `http://localhost:5173`.

For a different backend URL, create `client/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

## API

`GET /api/health` checks server availability.

`POST /api/emi/calculate` calculates the EMI and amortization schedule.

Request body:

```json
{
  "loanAmount": 1000000,
  "annualInterestRate": 7.22,
  "tenure": 12,
  "tenureUnit": "years"
}
```

The response contains monthly EMI, total interest, total payment, tenure in months and the yearly amortization schedule.

## Validation

- Loan amount must be greater than zero and no more than ₹100 crore.
- Annual interest rate must be between 0% and 100%.
- Tenure must be a positive whole number.
- Tenure cannot exceed 1,200 months.
- Tenure unit must be `years` or `months`.

## Tests

```bash
cd server
npm test
```

## EMI formula

`EMI = P × R × (1 + R)^N / ((1 + R)^N - 1)`

`P` is principal, `R` is monthly interest rate (annual rate / 12 / 100), and `N` is the number of monthly installments. For zero interest, EMI is `P / N`.

## Project structure

```text
loan-emi-calculator/
├── client/
│   └── src/
│       ├── components/
│       ├── services/emiService.js
│       ├── App.jsx
│       └── index.css
├── server/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── services/
│   └── server.js
├── README.md
└── .gitignore
```

No calculations are persisted. Each API request is calculated and returned immediately.
