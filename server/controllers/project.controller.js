// server/controllers/project.controller.js
import Project from "../models/project.model.js";
import buildCrud from "../helpers/crud.js";

export default buildCrud(Project, "Project");