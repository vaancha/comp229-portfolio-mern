import { render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { vi } from "vitest";
import ProtectedRoute from "../components/ProtectedRoute";
import { useAuth } from "../context/AuthContext";

vi.mock("../context/AuthContext", () => ({ useAuth: vi.fn() }));

function renderRoute() {
  render(
    <MemoryRouter initialEntries={["/messages"]}>
      <Routes>
        <Route path="/signin" element={<p>Sign in page</p>} />
        <Route
          path="/messages"
          element={
            <ProtectedRoute adminOnly>
              <p>Secret admin content</p>
            </ProtectedRoute>
          }
        />
      </Routes>
    </MemoryRouter>
  );
}

describe("ProtectedRoute (adminOnly)", () => {
  it("redirects visitors who are not signed in to the Sign In page", () => {
    useAuth.mockReturnValue({ isSignedIn: false, isAdmin: false });
    renderRoute();
    expect(screen.getByText("Sign in page")).toBeInTheDocument();
  });

  it("shows Access denied to a signed-in regular user", () => {
    useAuth.mockReturnValue({ isSignedIn: true, isAdmin: false });
    renderRoute();
    expect(screen.getByRole("heading", { name: "Access denied" })).toBeInTheDocument();
    expect(screen.queryByText("Secret admin content")).not.toBeInTheDocument();
  });

  it("shows the page to an admin", () => {
    useAuth.mockReturnValue({ isSignedIn: true, isAdmin: true });
    renderRoute();
    expect(screen.getByText("Secret admin content")).toBeInTheDocument();
  });
});
