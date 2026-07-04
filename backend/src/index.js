import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import menuRouter from "./routes/menu.js";

const app = express();
const PORT = process.env.PORT || 4000;
const MONGO_URL = process.env.MONGO_URL || "mongodb://mongo:27017/cloud_kitchen";

app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => res.json({ status: "ok" }));
app.use("/api/menu", menuRouter);

// Mongo connection is established but nothing depends on it yet in v1.
// This just proves the pipe is ready for when you add real models/collections.
mongoose
  .connect(MONGO_URL)
  .then(() => console.log("MongoDB connected:", MONGO_URL))
  .catch((err) => console.warn("MongoDB not connected (fine for v1):", err.message));

app.listen(PORT, () => console.log(`Backend API running on port ${PORT}`));
