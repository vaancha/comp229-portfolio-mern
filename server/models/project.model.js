// server/models/project.model.js
import mongoose from "mongoose";

const ProjectSchema = new mongoose.Schema({
  title: { type: String, required: [true, "Title is required"], trim: true },
  firstname: { type: String, required: [true, "First name is required"], trim: true },
  lastname: { type: String, required: [true, "Last name is required"], trim: true },
  email: { type: String, required: [true, "Email is required"], trim: true, lowercase: true },
  completion: { type: Date, required: [true, "Completion date is required"] },
  description: { type: String, trim: true },
  createdAt: { type: Date, default: Date.now },
});

// Third argument pins the collection name to "projects".
export default mongoose.model("Project", ProjectSchema, "projects");