describe("Portfolio app - end to end", () => {
  it("loads the home page and navigates to Projects", () => {
    cy.visit("/");
    cy.contains("Hi, I'm Vaancha Pandey.").should("be.visible");
    cy.contains("a", "Projects").click();
    cy.location("pathname").should("eq", "/projects");
    cy.contains("h1", "Projects").should("be.visible");
  });

  it("blocks a visitor who is not signed in from the admin Messages page", () => {
    cy.visit("/messages");
    cy.location("pathname").should("eq", "/signin");
    cy.contains("h1", "Sign In").should("be.visible");
  });

  it("shows an error for a wrong password", () => {
    cy.visit("/signin");
    cy.get("#email").type("admin@portfolio.com");
    cy.get("#password").type("WrongPassword1");
    cy.get("button[type=submit]").click();
    cy.get("[role=alert]").should("contain", "Email and password don't match");
  });

  it("lets the admin sign in, see the admin tools, and sign out", () => {
    cy.visit("/signin");
    cy.get("#email").type("admin@portfolio.com");
    cy.get("#password").type("Admin@123");
    cy.get("button[type=submit]").click();

    cy.location("pathname").should("eq", "/");
    cy.contains("Portfolio Admin").should("be.visible");
    cy.contains("Admin").should("be.visible");

    cy.contains("a", "Messages").click();
    cy.contains("h1", "Contact Messages").should("be.visible");

    cy.contains("a", "Projects").click();
    cy.contains("Add Project").should("be.visible");

    cy.contains("button", "Sign Out").click();
    cy.contains("a", "Sign In").should("be.visible");
  });
});
