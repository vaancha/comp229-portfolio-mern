// server/models/contact.model.js
import mongoose from "mongoose";

const ContactSchema = new mongoose.Schema({
  firstname: { type: String, required: [true, "First name is required"], trim: true },
  lastname: { type: String, required: [true, "Last name is required"], trim: true },
  email: { type: String, required: [true, "Email is required"], trim: true, lowercase: true },
  // Extra fields captured by the Assignment 1 contact form.
  phone: { type: String, trim: true },
  message: { type: String, trim: true },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Contact", ContactSchema);