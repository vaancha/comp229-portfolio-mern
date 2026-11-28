// server/routes/project.routes.js
import express from "express";
import ctrl from "../controllers/project.controller.js";
import { requireSignin, requireAdmin } from "../middleware/auth.js";

const router = express.Router();

// Everyone can read; only the admin can create, update or delete.
router.route("/")
  .get(ctrl.list) // GET    /api/projects
  .post(requireSignin, requireAdmin, ctrl.create) // POST   /api/projects
  .delete(requireSignin, requireAdmin, ctrl.removeAll); // DELETE /api/projects

router.route("/:id")
  .get(ctrl.read) // GET    /api/projects/:id
  .put(requireSignin, requireAdmin, ctrl.update) // PUT    /api/projects/:id
  .delete(requireSignin, requireAdmin, ctrl.remove); // DELETE /api/projects/:id

export default router;
