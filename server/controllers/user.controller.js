// server/controllers/user.controller.js
import User from "../models/user.model.js";
import buildCrud from "../helpers/crud.js";

const crud = buildCrud(User, "User");

// Public signup (POST /api/users): nobody can make themselves an admin by
// sending role in the request body, so the role is always forced to "user".
const create = (req, res) => {
  req.body = { ...req.body, role: "user" };
  return crud.create(req, res);
};

export default { ...crud, create };
