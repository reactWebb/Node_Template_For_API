import "dotenv/config";
import express from "express";
import cors from "cors";

import authRoutes from "../routes/authRoute.js";
import userRoutes from "../routes/userRoute.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({ status: "ok", message: "API is running" });
});

app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);

// Unknown routes
app.use((req, res) => {
    res.status(404).json({ message: "Route not found" });
});

// Local server (Vercel uses the exported app instead)
if (!process.env.VERCEL) {
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
}

export default app;
