describe("Create Set Form", () => {
  beforeEach(() => {
    cy.visit("http://localhost:1234");
    cy.contains("Card Set").click();
  });

  it("should successfully create a new card set with valid input", () => {
    cy.get("#titleInput").type("My Study Set", { force: true });
    cy.get('[data-cy="set_form"]').submit();
    cy.contains("My Study Set").should("be.visible");
  });

  it("should show an error when submitting an empty string", () => {
    cy.get('[data-cy="set_form"]').submit();
    cy.contains("TITLE CANNOT BE EMPTY").should("exist");
  });
});

describe("Add Card Form", () => {
  beforeEach(() => {
    cy.visit("http://localhost:1234");
    cy.contains("Card Set").click();
    cy.get("#titleInput").type("Test Set", { force: true });
    cy.get('[data-cy="set_form"]').submit();
    cy.contains("Test Set").click();
  });

  it("should successfully add a new card with valid inputs", () => {
    cy.get("#termInput").type("JavaScript", { force: true });
    cy.get("#descriptionInput").type("A programming language", { force: true });
    cy.get('[data-cy="card_form"]').submit();
    cy.contains("JavaScript").should("exist");
  });

  it("should show an error when term is empty", () => {
    cy.get("#descriptionInput").type("A programming language", { force: true });
    cy.get('[data-cy="card_form"]').submit();
    cy.contains("TERM CANNOT BE EMPTY").should("exist");
  });

  it("should show an error when description is empty", () => {
    cy.get("#termInput").type("JavaScript", { force: true });
    cy.get('[data-cy="card_form"]').submit();
    cy.contains("DESCRIPTION CANNOT BE EMPTY").should("exist");
  });

  it("should show an error when both inputs are empty", () => {
    cy.get('[data-cy="card_form"]').submit();
    cy.contains("TERM AND DESCRIPTION CANNOT BE EMPTY").should("exist");
  });
});
