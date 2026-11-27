// server/helpers/crud.js
// Builds the six standard CRUD controller functions for any Mongoose model so
// the contact, project and qualification controllers stay short and consistent.
const errorStatus = (error) => {
  if (error.name === "ValidationError") return 400;
  if (error.name === "CastError") return 400; // malformed :id
  if (error.code === 11000) return 409; // duplicate key (e.g. email)
  return 500;
};

export const sendError = (res, error) =>
  res.status(errorStatus(error)).json({ error: error.message });

export default function buildCrud(Model, label) {
  // POST /api/<resource> - add new document
  const create = async (req, res) => {
    try {
      const doc = await new Model(req.body).save();
      return res.status(201).json(doc);
    } catch (error) {
      return sendError(res, error);
    }
  };

  // GET /api/<resource> - get all documents
  const list = async (req, res) => {
    try {
      return res.json(await Model.find().sort({ createdAt: -1 }));
    } catch (error) {
      return sendError(res, error);
    }
  };

  // GET /api/<resource>/:id - get one document by id
  const read = async (req, res) => {
    try {
      const doc = await Model.findById(req.params.id);
      if (!doc) return res.status(404).json({ error: `${label} not found` });
      return res.json(doc);
    } catch (error) {
      return sendError(res, error);
    }
  };

  // PUT /api/<resource>/:id - update one document by id
  const update = async (req, res) => {
    try {
      const doc = await Model.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
      });
      if (!doc) return res.status(404).json({ error: `${label} not found` });
      return res.json(doc);
    } catch (error) {
      return sendError(res, error);
    }
  };

  // DELETE /api/<resource>/:id - remove one document by id
  const remove = async (req, res) => {
    try {
      const doc = await Model.findByIdAndDelete(req.params.id);
      if (!doc) return res.status(404).json({ error: `${label} not found` });
      return res.json({ message: `${label} deleted`, deleted: doc });
    } catch (error) {
      return sendError(res, error);
    }
  };

  // DELETE /api/<resource> - remove all documents
  const removeAll = async (req, res) => {
    try {
      const result = await Model.deleteMany({});
      return res.json({ message: `All ${label}s deleted`, deletedCount: result.deletedCount });
    } catch (error) {
      return sendError(res, error);
    }
  };

  return { create, list, read, update, remove, removeAll };
}