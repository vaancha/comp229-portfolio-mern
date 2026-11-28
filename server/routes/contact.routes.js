// server/routes/contact.routes.js
import express from "express";
import ctrl from "../controllers/contact.controller.js";
import { requireSignin, requireAdmin } from "../middleware/auth.js";

const router = express.Router();

// Anyone can send a message (public contact form); only the admin can read,
// edit or delete the messages that were received.
router.route("/")
  .get(requireSignin, requireAdmin, ctrl.list) // GET    /api/contacts
  .post(ctrl.create) // POST   /api/contacts
  .delete(requireSignin, requireAdmin, ctrl.removeAll); // DELETE /api/contacts

router.route("/:id")
  .get(requireSignin, requireAdmin, ctrl.read) // GET    /api/contacts/:id
  .put(requireSignin, requireAdmin, ctrl.update) // PUT    /api/contacts/:id
  .delete(requireSignin, requireAdmin, ctrl.remove); // DELETE /api/contacts/:id

export default router;
