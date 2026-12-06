import { calculateLoan } from "../services/emiService.js";

export const calculateEmi = (req, res) => {
  res.status(200).json({
    success: true,
    data: calculateLoan(req.emiInput)
  });
};
