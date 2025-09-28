import "dotenv/config";
import express from "express";
import router from "./routes/index.route.js";

const PORT = process.env.PORT || 3000;
const app = express();

// Middleware pour parser du JSON
app.use(express.json());

// Endpoint de test
app.use("/api", router);

app.listen(PORT, () => {
  console.log(`Healthcheck at http://localhost:${PORT}/api/health`);
});
