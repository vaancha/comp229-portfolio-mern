// server/routes/auth.routes.js
import express from "express";
import authCtrl from "../controllers/auth.controller.js";

const router = express.Router();

router.post("/signin", authCtrl.signin); // POST /auth/signin
router.get("/signout", authCtrl.signout); // GET  /auth/signout

export default router;