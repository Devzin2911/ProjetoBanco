describe('Entradas da Tela Principal', () => {

    beforeEach(() => {
        cy.viewport(622, 867)
        cy.visit('http://localhost:4200/')
        cy.screenshot(`evidencias-Jornadas/screenshot-${Date.now()}`)
    })

    afterEach(() => {
        cy.screenshot(`evidencias-Jornadas/screenshot-${Date.now()}`)
        cy.get('.btn-voltar').click()
    })

    it('caminho para transferencias', () => {
        cy.get(':nth-child(1) > .link').click()
        cy.wait(2000)
    })

    it('caminho para o pix', () => {
        cy.get(':nth-child(2) > .link').click()
        cy.wait(2000)
    })

    it('caminho para Pagamentos', () => {
        cy.get(':nth-child(3) > .link').click()
        cy.wait(2000)
    })

    it('caminho para Cartões', () => {
        cy.get(':nth-child(4) > .link').click()
        cy.wait(2000)
    })

    it('caminho para Limites de Crédito', () => {
        cy.get(':nth-child(5) > .link').click()
        cy.wait(2000)
    })
})

