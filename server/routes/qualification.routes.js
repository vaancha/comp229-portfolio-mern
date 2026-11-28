// server/routes/qualification.routes.js
import express from "express";
import ctrl from "../controllers/qualification.controller.js";
import { requireSignin, requireAdmin } from "../middleware/auth.js";

const router = express.Router();

// Everyone can read; only the admin can create, update or delete.
router.route("/")
  .get(ctrl.list) // GET    /api/qualifications
  .post(requireSignin, requireAdmin, ctrl.create) // POST   /api/qualifications
  .delete(requireSignin, requireAdmin, ctrl.removeAll); // DELETE /api/qualifications

router.route("/:id")
  .get(ctrl.read) // GET    /api/qualifications/:id
  .put(requireSignin, requireAdmin, ctrl.update) // PUT    /api/qualifications/:id
  .delete(requireSignin, requireAdmin, ctrl.remove); // DELETE /api/qualifications/:id

export default router;
