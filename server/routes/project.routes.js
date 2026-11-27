// server/routes/project.routes.js
import express from "express";
import ctrl from "../controllers/project.controller.js";
import { requireSignin } from "../middleware/auth.js";

const router = express.Router();

router.route("/")
  .get(ctrl.list) // GET    /api/projects (public)
  .post(requireSignin, ctrl.create) // POST   /api/projects
  .delete(requireSignin, ctrl.removeAll); // DELETE /api/projects

router.route("/:id")
  .get(ctrl.read) // GET    /api/projects/:id (public)
  .put(requireSignin, ctrl.update) // PUT    /api/projects/:id
  .delete(requireSignin, ctrl.remove); // DELETE /api/projects/:id

export default router;