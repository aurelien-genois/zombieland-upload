import "dotenv/config";
import express from "express";
import morgan from "morgan";
import router from "./routes/index.route.js";

const PORT = process.env.PORT || 3000;
const app = express();

// Middleware pour parser du JSON
app.use(express.json());

app.use(morgan("dev"));

// Endpoint de test
app.use("/api", router);

app.listen(PORT, () => {
  console.log(`Healthcheck at http://localhost:${PORT}/api/health`);
});
