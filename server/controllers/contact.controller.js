// server/controllers/contact.controller.js
import Contact from "../models/contact.model.js";
import buildCrud from "../helpers/crud.js";

export default buildCrud(Contact, "Contact");