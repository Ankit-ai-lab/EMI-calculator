import "dotenv/config";
import express from "express";
import cors from "cors";
import emiRoutes from "./routes/emiRoutes.js";
import errorMiddleware from "./middleware/errorMiddleware.js";

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json({ limit: "10kb" }));

app.get("/api/health", (req, res) => {
  res.status(200).json({ success: true, message: "EMI API is running." });
});

app.use("/api/emi", emiRoutes);
app.use((req, res) => res.status(404).json({ success: false, message: "Route not found." }));
app.use(errorMiddleware);

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`EMI API running on port ${port}`));
