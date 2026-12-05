import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { vi } from "vitest";
import SignIn from "../pages/signin";
import { useAuth } from "../context/AuthContext";

vi.mock("../context/AuthContext", () => ({ useAuth: vi.fn() }));

function renderSignIn() {
  render(
    <MemoryRouter>
      <SignIn />
    </MemoryRouter>
  );
}

describe("SignIn page", () => {
  it("renders the email and password fields", () => {
    useAuth.mockReturnValue({ signin: vi.fn() });
    renderSignIn();
    expect(screen.getByLabelText("Email Address")).toBeInTheDocument();
    expect(screen.getByLabelText("Password")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Sign In" })).toBeInTheDocument();
  });

  it("calls signin with the typed email and password", async () => {
    const signin = vi.fn().mockResolvedValue({ name: "Test User" });
    useAuth.mockReturnValue({ signin });
    renderSignIn();
    await userEvent.type(screen.getByLabelText("Email Address"), "testuser@test.com");
    await userEvent.type(screen.getByLabelText("Password"), "secret123");
    await userEvent.click(screen.getByRole("button", { name: "Sign In" }));
    expect(signin).toHaveBeenCalledWith("testuser@test.com", "secret123");
  });

  it("shows the error message when sign in fails", async () => {
    const signin = vi.fn().mockRejectedValue(new Error("Email and password don't match"));
    useAuth.mockReturnValue({ signin });
    renderSignIn();
    await userEvent.type(screen.getByLabelText("Email Address"), "a@b.com");
    await userEvent.type(screen.getByLabelText("Password"), "wrongpass");
    await userEvent.click(screen.getByRole("button", { name: "Sign In" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Email and password don't match");
  });
});
