// server/middleware/auth.js
import jwt from "jsonwebtoken";

const secret = () => process.env.JWT_SECRET || "dev-only-change-me";

export const signToken = (user) =>
  jwt.sign({ _id: user._id, email: user.email, role: user.role }, secret(), { expiresIn: "1d" });

// Protects a route: accepts "Authorization: Bearer <token>" or the "t" cookie
// set at signin. Sets req.auth to the decoded token payload.
export const requireSignin = (req, res, next) => {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : req.cookies?.t;
  if (!token) return res.status(401).json({ error: "Authentication required" });
  try {
    req.auth = jwt.verify(token, secret());
    return next();
  } catch {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
};

// Use AFTER requireSignin: only users whose token says role "admin" may continue.
export const requireAdmin = (req, res, next) => {
  if (req.auth?.role !== "admin") {
    return res.status(403).json({ error: "Admin access required" });
  }
  return next();
};
