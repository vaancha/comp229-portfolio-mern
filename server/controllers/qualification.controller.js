// server/controllers/qualification.controller.js
import Qualification from "../models/qualification.model.js";
import buildCrud from "../helpers/crud.js";

export default buildCrud(Qualification, "Qualification");