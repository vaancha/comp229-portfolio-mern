// server.js
// Entry point for the backend. Loads environment variables, connects to
// MongoDB, then starts the configured Express app listening on PORT.
import "dotenv/config";
import app from "./server/express.js";
import connectDB from "./server/db.js";

const PORT = process.env.PORT || 3000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/`);
  });
});

export default app;