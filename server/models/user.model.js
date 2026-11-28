// server/models/user.model.js
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const UserSchema = new mongoose.Schema({
  name: { type: String, required: [true, "Name is required"], trim: true },
  email: {
    type: String,
    required: [true, "Email is required"],
    unique: true,
    trim: true,
    lowercase: true,
    match: [/.+@.+\..+/, "Please enter a valid email address"],
  },
  // Stores the bcrypt hash, never the plain-text password.
  password: { type: String, required: [true, "Password is required"], minlength: 6 },
  // "admin" can create/update/delete everything; "user" can only view.
  role: { type: String, enum: ["user", "admin"], default: "user" },
  created: { type: Date, default: Date.now },
  updated: { type: Date, default: Date.now },
});

// Hash the password whenever it is new or changed (create via save()).
UserSchema.pre("save", async function () {
  if (this.isModified("password")) {
    this.password = await bcrypt.hash(this.password, 10);
  }
});

// Updates via findByIdAndUpdate: hash a new password and bump "updated".
UserSchema.pre("findOneAndUpdate", async function () {
  const update = this.getUpdate() || {};
  if (update.password) update.password = await bcrypt.hash(update.password, 10);
  update.updated = new Date();
  this.setUpdate(update);
});

UserSchema.methods.authenticate = function (plainText) {
  return bcrypt.compare(plainText, this.password);
};

// Never leak the password hash in JSON responses.
UserSchema.set("toJSON", {
  transform: (doc, ret) => {
    delete ret.password;
    delete ret.__v;
    return ret;
  },
});

export default mongoose.model("User", UserSchema);
