describe('Botão de Cancelamento de Cheque Especial', () => {

     before(() => {
        cy.viewport(622, 867)
                cy.visit('http://localhost:4200/')
                cy.screenshot(`evidencia-cancelamento/screenshot-${Date.now()}`);
    })


    after(() => {
        cy.screenshot(Cypress.currentTest.title, {capture: "viewport"})
        cy.screenshot(`evidencia-cancelamento/screenshot-${Date.now()}`);
    }) 

    it('direcionamento para o cancelamento', () => {
        cy.get(':nth-child(5) > .link').should('contain', 'Limites de Crédito')
        cy.get(':nth-child(5) > .link').click()
        cy.screenshot(`evidencia-cancelamento/screenshot-${Date.now()}`);
        cy.get(':nth-child(5) > .link').should('contain', 'Gerenciar')
        cy.get(':nth-child(5) > .link').click()
        cy.screenshot(`evidencia-cancelamento/screenshot-${Date.now()}`);
        cy.get(':nth-child(3) > .botao-estilizado').should('contain', 'Solicitar Cancelamento')
        cy.get(':nth-child(3) > .botao-estilizado').click()
        cy.screenshot(`evidencia-cancelamento/screenshot-${Date.now()}`);
        cy.get('.title-center').should('contain', 'Sistema Indisponível')
        cy.wait(2000)
        cy.get('.img-error-m').should('be.visible')
        cy.get('.titulo > h1').should('contain', 'Desculpe, mas o sistema está indisponível no momento')
        cy.get('h3').should('contain', 'Tente novamente mais tarde')
        cy.screenshot(`evidencia-cancelamento/screenshot-${Date.now()}`);
        cy.get('button').should('contain', 'Ok, entendi')
        cy.get('button').click()
    })
})