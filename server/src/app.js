import express from "express";
import cors from "cors";
import helmet from "helmet";

import gmailRoutes from "./routes/gmail.routes.js";

const app = express();

app.use(helmet());

app.use(cors({
  origin: "http://localhost:5173",
}));

app.use(express.json());

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "SysCare API is running",
  });
});

app.use("/api/gmail", gmailRoutes);

export default app;
