// server/routes/qualification.routes.js
import express from "express";
import ctrl from "../controllers/qualification.controller.js";
import { requireSignin } from "../middleware/auth.js";

const router = express.Router();

router.route("/")
  .get(ctrl.list) // GET    /api/qualifications (public)
  .post(requireSignin, ctrl.create) // POST   /api/qualifications
  .delete(requireSignin, ctrl.removeAll); // DELETE /api/qualifications

router.route("/:id")
  .get(ctrl.read) // GET    /api/qualifications/:id (public)
  .put(requireSignin, ctrl.update) // PUT    /api/qualifications/:id
  .delete(requireSignin, ctrl.remove); // DELETE /api/qualifications/:id

export default router;