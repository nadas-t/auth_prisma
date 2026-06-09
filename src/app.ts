import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import pagesRotas from "./routes/pages.js";

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configurar o EJS (View Engine)
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// Middleware para aceitar JSON
app.use(express.json());

// Rotas
app.get("/", (req, res) => {
  res.render("inicial");
});
app.use("/", pagesRotas);

export { app };
