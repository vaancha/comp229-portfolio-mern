// server/routes/user.routes.js
import express from "express";
import ctrl from "../controllers/user.controller.js";
import { requireSignin, requireAdmin } from "../middleware/auth.js";

const router = express.Router();

// Signup is public (role is forced to "user" in the controller);
// managing users is admin only.
router.route("/")
  .get(requireSignin, requireAdmin, ctrl.list) // GET    /api/users
  .post(ctrl.create) // POST   /api/users
  .delete(requireSignin, requireAdmin, ctrl.removeAll); // DELETE /api/users

router.route("/:id")
  .get(requireSignin, requireAdmin, ctrl.read) // GET    /api/users/:id
  .put(requireSignin, requireAdmin, ctrl.update) // PUT    /api/users/:id
  .delete(requireSignin, requireAdmin, ctrl.remove); // DELETE /api/users/:id

export default router;
