import express from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.send("🚀 API is running on EC2");
});

// Health check route
app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Server is healthy",
    time: new Date().toISOString(),
  });
});

// Test API route
app.get("/api/test", (req, res) => {
  res.json({
    success: true,
    data: {
      name: "AWS Node.js App",
      env: process.env.NODE_ENV || "development",
    },
  });
});

// Sample POST route
app.post("/api/data", (req, res) => {
  const body = req.body;

  res.json({
    message: "Data received successfully",
    yourData: body,
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
