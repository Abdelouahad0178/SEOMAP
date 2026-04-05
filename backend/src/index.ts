import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import auditRoutes from "./routes/audit";
import contentRoutes from "./routes/content";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://extravoi.web.app",
    "https://extravoi.firebaseapp.com",
  ],
}));
app.use(express.json());

app.use("/api/audit", auditRoutes);
app.use("/api/content", contentRoutes);

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`🚀 SEOMAP Backend running on http://localhost:${PORT}`);
});
