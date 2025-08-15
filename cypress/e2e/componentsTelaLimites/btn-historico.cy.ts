describe('Botão Histórico de uso', () => {

    beforeEach(() => {
        cy.viewport(622, 867)
                cy.visit('http://localhost:4200/')
                cy.screenshot(`evidencia-historico/screenshot-${Date.now()}`);
    })


    afterEach(() => {
        cy.screenshot(Cypress.currentTest.title, {capture: "viewport"})
        cy.screenshot(`evidencia-historico/screenshot-${Date.now()}`);
    }) 

    it('direcionamento para histórico de uso', () => {
        cy.get(':nth-child(5) > .link').should('contain', 'Limites de Crédito')
        cy.get(':nth-child(5) > .link').click()
        cy.screenshot(`evidencia-historico/screenshot-${Date.now()}`);
        cy.get(':nth-child(5) > .link').should('contain', 'Gerenciar')
        cy.get(':nth-child(5) > .link').click()
        cy.screenshot(`evidencia-historico/screenshot-${Date.now()}`);
        cy.get(':nth-child(1) > .botao-estilizado').should('contain', 'Histórico de Uso')
        cy.get(':nth-child(1) > .botao-estilizado').click()
        cy.screenshot(`evidencia-historico/screenshot-${Date.now()}`);
        cy.get('.title-center').should('contain', 'Histórico de Uso')
        cy.wait(2000)
        cy.get(':nth-child(2) > h1').should('contain', 'Extrato do Cheque Especial')
        cy.get('.app-container > :nth-child(2) > :nth-child(2)').should('contain', 'Esse extrato é referente ao último período usado')
        cy.get(':nth-child(2) > :nth-child(3)').should('contain', 'Janeiro/2025')
        cy.get('.alerta').should('contain', 'Ops! Não há resultados para o período que você selecionou')
        cy.screenshot(`evidencia-historico/screenshot-${Date.now()}`);
    })
})