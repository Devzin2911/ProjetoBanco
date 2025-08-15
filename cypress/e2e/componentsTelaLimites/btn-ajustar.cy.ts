describe('Botão de Ajuste de Limites', () => {

    before(() => {
        cy.viewport(622, 867)
                cy.visit('http://localhost:4200/')
                cy.screenshot(`evidencia-ajusteLimite/screenshot-${Date.now()}`);
    })


    after(() => {
        cy.screenshot(Cypress.currentTest.title, {capture: "viewport"})
        cy.screenshot(`evidencia-ajusteLimite/screenshot-${Date.now()}`);
    }) 



    it('direcionamento para ajuste de limite', () => {
        cy.get(':nth-child(5) > .link').should('contain', 'Limites de Crédito')
        cy.get(':nth-child(5) > .link').click()
         cy.screenshot(`evidencia-ajusteLimite/screenshot-${Date.now()}`);
        cy.get(':nth-child(5) > .link').should('contain', 'Gerenciar')
        cy.get(':nth-child(5) > .link').click()
         cy.screenshot(`evidencia-ajusteLimite/screenshot-${Date.now()}`);
        cy.get(':nth-child(2) > .botao-estilizado').should('contain', 'Ajustar Limite')
        cy.get(':nth-child(2) > .botao-estilizado').click()
        cy.screenshot(`evidencia-ajusteLimite/screenshot-${Date.now()}`);
        cy.get('.title-center').should('contain', 'Ajustar Limite')
        cy.wait(2000)
        cy.get(':nth-child(2) > h2').should('contain', 'Ajustar limite do cheque especial')
        cy.get('.app-container > :nth-child(2) > :nth-child(2)').should('contain', 'Aumente ou diminua seu limite atual como precisar, você pode ajustar uma vez ao dia.')
        cy.get('.info > :nth-child(1)').should('contain', 'Limite atual')
        cy.get('.info > :nth-child(2)').should('contain', 'Limite em uso')
        cy.screenshot(`evidencia-ajusteLimite/screenshot-${Date.now()}`);
        cy.get('#novoLimite').should('be.visible')
    })
})