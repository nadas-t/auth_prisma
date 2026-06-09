import type { Request, Response } from "express";

export function renderCadastro(req: Request, res: Response) {
  // renderiza a página de cadastro (views/cadastro.ejs)
  return res.render("cadastro");
}

export function renderDashboard(req: Request, res: Response) {
  // renderiza a dashboard (views/dashboard.ejs)
  return res.render("dashboard");
}

export function renderLogin(req: Request, res: Response) {
  // renderiza a página de login (views/login.ejs)
  return res.render("login");
}
