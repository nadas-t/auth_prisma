import { Router } from "express";
import {
  renderCadastro,
  renderDashboard,
  renderLogin,
} from "../controllers/pagesControllers.js";

const router = Router();

router.get("/cadastro", renderCadastro);
router.get("/dashboard", renderDashboard);
router.get("/login", renderLogin);

export default router;
