import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";
import Footer from "./components/footer";
import Home from "./pages/home";
import ProtectedRoute from "./components/ProtectedRoute";
import "./App.css";

// Performance: every page except Home is loaded only when the visitor opens it
// (code splitting), so the first page load downloads much less JavaScript.
const About = lazy(() => import("./pages/about"));
const Projects = lazy(() => import("./pages/projects"));
const Education = lazy(() => import("./pages/education"));
const Services = lazy(() => import("./pages/services"));
const Contact = lazy(() => import("./pages/contact"));
const SignIn = lazy(() => import("./pages/signin"));
const SignUp = lazy(() => import("./pages/signup"));
const Messages = lazy(() => import("./pages/messages"));

function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="page-content">
        <Suspense fallback={<p className="page-intro" role="status">Loading...</p>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/education" element={<Education />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/messages" element={<ProtectedRoute adminOnly><Messages /></ProtectedRoute>} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

export default App;
