// server/scripts/seed-admin.js
// Creates (or resets) the hard-coded ADMIN account in MongoDB.
// Run once with:  npm run seed:admin
import "dotenv/config";
import mongoose from "mongoose";
import User from "../models/user.model.js";

const ADMIN = {
  name: "Portfolio Admin",
  email: process.env.ADMIN_EMAIL || "admin@portfolio.com",
  password: process.env.ADMIN_PASSWORD || "Admin@123",
};

await mongoose.connect(process.env.MONGODB_URI);

let admin = await User.findOne({ email: ADMIN.email });
if (admin) {
  admin.name = ADMIN.name;
  admin.password = ADMIN.password; // hashed by the model's pre-save hook
  admin.role = "admin";
} else {
  admin = new User({ ...ADMIN, role: "admin" });
}
await admin.save();

console.log(`Admin ready -> email: ${ADMIN.email}  password: ${ADMIN.password}`);
await mongoose.disconnect();
