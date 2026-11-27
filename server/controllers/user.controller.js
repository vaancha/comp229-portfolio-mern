// server/controllers/user.controller.js
import User from "../models/user.model.js";
import buildCrud from "../helpers/crud.js";

export default buildCrud(User, "User");