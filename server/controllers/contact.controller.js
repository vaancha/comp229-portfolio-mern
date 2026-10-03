// server/controllers/contact.controller.js
import Contact from "../models/contact.model.js";

// POST /api/contact
const create = async (req, res) => {
  const contact = new Contact(req.body);

  try {
    await contact.save();
    return res.status(201).json({
      message: "Thanks for reaching out! Your message has been received.",
      contact,
    });
  } catch (error) {
    const status = error.name === "ValidationError" ? 400 : 500;
    return res.status(status).json({ error: error.message });
  }
};

// GET /api/contact
const list = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    return res.json(contacts);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export default { create, list };