import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import authRoutes from "./routes/auth.js";

const app = express();
app.use(express.json());
app.use(cors());

// ✅ MongoDB Connection
mongoose
  .connect(
    "mongodb+srv://usman:Usmandon@cluster0.cpsec5n.mongodb.net/usman?retryWrites=true&w=majority"
  )
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// ✅ Use Routes
app.use("/api/auth", authRoutes);

app.listen(3001, () => {
  console.log("🚀 Server is running on port 3001");
});
