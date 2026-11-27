// server/routes/contact.routes.js
import express from "express";
import ctrl from "../controllers/contact.controller.js";
import { requireSignin } from "../middleware/auth.js";

const router = express.Router();

router.route("/")
  .get(requireSignin, ctrl.list) // GET    /api/contacts
  .post(ctrl.create) // POST   /api/contacts (public: contact form)
  .delete(requireSignin, ctrl.removeAll); // DELETE /api/contacts

router.route("/:id")
  .get(requireSignin, ctrl.read) // GET    /api/contacts/:id
  .put(requireSignin, ctrl.update) // PUT    /api/contacts/:id
  .delete(requireSignin, ctrl.remove); // DELETE /api/contacts/:id

export default router;