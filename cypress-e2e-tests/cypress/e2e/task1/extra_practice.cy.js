describe('Task 1 - Extra Practice (Bonus Tasks)', () => {
  beforeEach(() => {
    cy.visit('https://www.saucedemo.com');
    cy.get('#user-name').type('standard_user');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();
    cy.url().should('include', '/inventory.html');
  });

  it('Bonus 1: Check visibility of button, image, and text', () => {
    cy.get('.app_logo').should('be.visible').and('have.text', 'Swag Labs');
    cy.get('.inventory_item_img img').first().should('be.visible');
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').should('be.visible');
  });

  it('Bonus 2: Select option from dropdown and assert page updates', () => {
    // Sort products by Price (low to high)
    cy.get('[data-test="product-sort-container"]').select('lohi');
    cy.get('.inventory_item_price').first().should('have.text', '$7.99');
  });

  it('Bonus 3: Logout and assert login page is shown again', () => {
    cy.get('#react-burger-menu-btn').click();
    cy.get('#logout_sidebar_link').should('be.visible').click();
    cy.url().should('eq', 'https://www.saucedemo.com/');
    cy.get('#login-button').should('be.visible');
  });

  it('Bonus 4: Capture page using cy.screenshot()', () => {
    cy.get('.title').should('have.text', 'Products');
    cy.screenshot('saucedemo-products-page');
  });

  it('Bonus 6: Use cy.contains() to find elements by text', () => {
    cy.contains('Sauce Labs Backpack').click();
    cy.url().should('include', '/inventory-item.html');
    cy.contains('button', 'Add to cart').should('be.visible').click();
    cy.contains('button', 'Remove').should('be.visible');
  });
});