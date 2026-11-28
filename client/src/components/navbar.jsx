import { useState } from "react";
import { NavLink } from "react-router-dom";
import Logo from "./logo";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);
  const { user, isSignedIn, isAdmin, signout } = useAuth();

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About Me" },
    { path: "/projects", label: "Projects" },
    { path: "/education", label: "Education" },
    { path: "/services", label: "Services" },
    { path: "/contact", label: "Contact Me" },
  ];

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <NavLink to="/" className="brand" onClick={closeMenu}>
          <Logo initials="VP" />
          <span className="brand-name">Vaancha Pandey</span>
        </NavLink>

        <button className="menu-toggle" aria-label="Toggle navigation menu" aria-expanded={isMenuOpen} onClick={() => setIsMenuOpen((open) => !open)}>
          <span /><span /><span />
        </button>

        <nav className={`nav-links ${isMenuOpen ? "open" : ""}`}>
          {navLinks.map((link) => (
            <NavLink key={link.path} to={link.path} className={({ isActive }) => (isActive ? "active" : "")} onClick={closeMenu}>
              {link.label}
            </NavLink>
          ))}
          {isAdmin && (
            <NavLink to="/messages" className={({ isActive }) => (isActive ? "active" : "")} onClick={closeMenu}>Messages</NavLink>
          )}
          {isSignedIn ? (
            <>
              <span className="nav-user">{user.name}{isAdmin && <span className="admin-badge">Admin</span>}</span>
              <button className="btn btn-small btn-secondary" onClick={() => { closeMenu(); signout(); }}>Sign Out</button>
            </>
          ) : (
            <>
              <NavLink to="/signin" className={({ isActive }) => (isActive ? "active" : "")} onClick={closeMenu}>Sign In</NavLink>
              <NavLink to="/signup" className={({ isActive }) => (isActive ? "active" : "")} onClick={closeMenu}>Sign Up</NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
