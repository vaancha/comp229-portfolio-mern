// server/routes/contact.routes.js
import express from "express";
import contactCtrl from "../controllers/contact.controller.js";

const router = express.Router();

router.route("/")
  .post(contactCtrl.create) // POST /api/contact
  .get(contactCtrl.list); // GET  /api/contact

export default router;