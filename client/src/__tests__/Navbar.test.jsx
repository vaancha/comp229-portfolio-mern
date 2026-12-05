import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { vi } from "vitest";
import Navbar from "../components/navbar";
import { useAuth } from "../context/AuthContext";

vi.mock("../context/AuthContext", () => ({ useAuth: vi.fn() }));

const renderNavbar = () =>
  render(
    <MemoryRouter>
      <Navbar />
    </MemoryRouter>
  );

describe("Navbar", () => {
  it("shows Sign In and Sign Up when signed out", () => {
    useAuth.mockReturnValue({ user: null, isSignedIn: false, isAdmin: false, signout: vi.fn() });
    renderNavbar();
    expect(screen.getByRole("link", { name: "Sign In" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Sign Up" })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Messages" })).not.toBeInTheDocument();
  });

  it("shows the user name and Sign Out for a regular user, without Messages", () => {
    useAuth.mockReturnValue({ user: { name: "Test User" }, isSignedIn: true, isAdmin: false, signout: vi.fn() });
    renderNavbar();
    expect(screen.getByText("Test User")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Sign Out" })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Messages" })).not.toBeInTheDocument();
  });

  it("shows the Admin badge and the Messages link for an admin", () => {
    useAuth.mockReturnValue({ user: { name: "Portfolio Admin" }, isSignedIn: true, isAdmin: true, signout: vi.fn() });
    renderNavbar();
    expect(screen.getByText("Admin")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Messages" })).toBeInTheDocument();
  });
});
