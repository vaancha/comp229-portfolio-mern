// server/routes/user.routes.js
import express from "express";
import ctrl from "../controllers/user.controller.js";
import { requireSignin } from "../middleware/auth.js";

const router = express.Router();

router.route("/")
  .get(requireSignin, ctrl.list) // GET    /api/users
  .post(ctrl.create) // POST   /api/users (public: signup)
  .delete(requireSignin, ctrl.removeAll); // DELETE /api/users

router.route("/:id")
  .get(requireSignin, ctrl.read) // GET    /api/users/:id
  .put(requireSignin, ctrl.update) // PUT    /api/users/:id
  .delete(requireSignin, ctrl.remove); // DELETE /api/users/:id

export default router;