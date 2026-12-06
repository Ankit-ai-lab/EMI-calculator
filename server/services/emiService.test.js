import test from "node:test";
import assert from "node:assert/strict";
import { calculateLoan } from "./emiService.js";

test("calculates EMI and yearly amortization", () => {
  const result = calculateLoan({
    loanAmount: 500000,
    annualInterestRate: 10,
    tenure: 5,
    tenureUnit: "years"
  });
  assert.equal(result.tenureMonths, 60);
  assert.equal(result.amortizationSchedule.length, 5);
  assert.equal(result.amortizationSchedule.at(-1).closingBalance, 0);
  assert.ok(result.monthlyEmi > 0);
  assert.ok(result.totalInterest > 0);
});

test("supports zero interest and partial final year", () => {
  const result = calculateLoan({
    loanAmount: 120000,
    annualInterestRate: 0,
    tenure: 13,
    tenureUnit: "months"
  });
  assert.equal(result.amortizationSchedule.length, 2);
  assert.equal(result.amortizationSchedule[1].periodMonths, 1);
  assert.equal(result.amortizationSchedule.at(-1).closingBalance, 0);
});
