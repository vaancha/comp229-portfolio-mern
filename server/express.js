// server/express.js
import express from "express";
import bodyParser from "body-parser";
import cookieParser from "cookie-parser";
import compress from "compression";
import cors from "cors";
import helmet from "helmet";
import path from "path";
import { fileURLToPath } from "url";

import contactRoutes from "./routes/contact.routes.js";
import projectRoutes from "./routes/project.routes.js";
import qualificationRoutes from "./routes/qualification.routes.js";
import userRoutes from "./routes/user.routes.js";
import authRoutes from "./routes/auth.routes.js";

const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(compress());
app.use(helmet());
app.use(cors({ origin: true, credentials: true }));

app.use("/api/contacts", contactRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/qualifications", qualificationRoutes);
app.use("/api/users", userRoutes);
app.use("/auth", authRoutes);

if (process.env.NODE_ENV === "production") {
  // In production one server does everything: it serves the built React app
  // (client/dist) AND the API, so the site needs just one URL.
  const clientDist = path.join(path.dirname(fileURLToPath(import.meta.url)), "../client/dist");
  app.use(
    express.static(clientDist, {
      index: false,
      setHeaders: (res, filePath) => {
        // Vite file names contain a content hash, so they can be cached for a year.
        // index.html must never be cached, or visitors would miss new deployments.
        res.setHeader(
          "Cache-Control",
          filePath.endsWith(".html") ? "no-cache" : "public, max-age=31536000, immutable"
        );
      },
    })
  );
  // Any other URL (like /projects or /signin) is a React Router page.
  app.get(/^\/(?!api\/|auth\/).*/, (req, res) => {
    res.setHeader("Cache-Control", "no-cache");
    res.sendFile(path.join(clientDist, "index.html"));
  });
} else {
  app.get("/", (req, res) => {
    res.json({ message: "Welcome to the Portfolio API." });
  });
}

export default app;
