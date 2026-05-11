describe("Navigation Tests", () => {
  beforeEach(() => {
    cy.visit("http://localhost:1234");
  });

  it("navigates to Home page when Home is clicked", () => {
    cy.get("#homePage").click();
    cy.url().should("include", "/");
    cy.get("main").should(
      "contain.text",
      "Study NightA Digital Study Solution for the Modern World"
    );
  });

  it("navigates to About page when About is clicked", () => {
    cy.get("#aboutPage").click();
    cy.get("main").should("contain.text", "About Study Night");
  });

  it("navigates to Card Sets page when Card Sets is clicked", () => {
    cy.get("#cardSetPage").click();
    cy.get("main").should("contain.text", "Study Set Library");
  });
  it("Home link exists", () => {
    cy.get("#homePage").should("exist");
  });

  it("About link exists", () => {
    cy.get("#aboutPage").should("exist");
  });

  it("Card Sets link exists", () => {
    cy.get("#cardSetPage").should("exist");
  });
});
