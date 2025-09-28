import "dotenv/config";
import express from "express";

const PORT = process.env.PORT || 3000;
const app = express();

// Middleware pour parser du JSON
app.use(express.json());

// Endpoint de test
app.get("/health", (_req, res) => res.send("Server is healthy"));

app.listen(PORT, () => {
  console.log(`Healthcheck at http://localhost:${PORT}/health`);
});
