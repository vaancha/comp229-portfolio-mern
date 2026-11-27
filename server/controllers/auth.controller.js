// server/controllers/auth.controller.js
import User from "../models/user.model.js";
import { signToken } from "../middleware/auth.js";

// POST /auth/signin
const signin = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }
    const user = await User.findOne({ email: String(email).toLowerCase() });
    // Same message for both cases so we don't reveal which emails exist.
    if (!user || !(await user.authenticate(password))) {
      return res.status(401).json({ error: "Email and password don't match" });
    }
    const token = signToken(user);
    res.cookie("t", token, { httpOnly: true, sameSite: "lax", maxAge: 24 * 60 * 60 * 1000 });
    return res.json({ token, user });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

// GET /auth/signout
const signout = (req, res) => {
  res.clearCookie("t");
  return res.json({ message: "Signed out" });
};

export default { signin, signout };