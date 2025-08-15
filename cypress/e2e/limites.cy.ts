describe('Tela de Limites de Crédito', () => {

    beforeEach(() => {
        cy.viewport(622, 867)
        cy.visit('http://localhost:4200/')
        cy.screenshot(`screenshot-${Date.now()}`);
    }) 


    afterEach(() => {
            cy.screenshot(Cypress.currentTest.title, {capture: "viewport"})
            cy.screenshot(`screenshot-${Date.now()}`);
        })

    it.only('Verificar jornada de Cheque Especial', () => {
        cy.wait(2000)
        cy.get(':nth-child(5) > .link').should('be.visible').click()
        cy.wait(2000)
        cy.get('.header-title > h2').should('contain', 'GG Bank')
        cy.get('.title-center').should('contain', 'Limites de Crédito')
        cy.get('.subtitulo').should('contain', 'Consulte seus limites atuais')
        cy.get('.cartao > h2').should('contain', 'Cheque Especial')
        cy.get('.valor-disp').should('contain', 'DISPONÍVEL:')
        cy.get('.limitUsado').contains('R$ 0.00 (em uso)')
        cy.get('.limitAtual').contains('R$ 2,000.00 (Limite Atual)')
        cy.get('.alerta').should('contain', 'Se você tem limite unificado de cartão de crédito, acesse o menu Cartões e toque em Limite do Cartão.')
    })
})