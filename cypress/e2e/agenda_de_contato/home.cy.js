/// <reference types="cypress" />


describe('teste para a home', () =>{
    beforeEach(() => {       
        cy.visit('https://ebac-agenda-contatos-tan.vercel.app')
    })
    it('Deve renderizar 3 inputs', () => {
        cy.get('input').should('have.length', 3 )
    })
    it('Deve preencher o formulario e adicionar ao contatos', () => {
        cy.get('[type="text"]').type('Igor Viana')
        cy.get('[type="email"]').type('Igor.viana560@gmail.com')
        cy.get('[type="tel"]').type('81992814280')
        cy.get('.adicionar').click()
    })
    it('Deve alterar o contato', () => {
        cy.get('.edit').first().click()
        cy.get('input').should('have.length', 3 )
        cy.get('.sc-gLDzan > div> button').should('have.length', 2)
        cy.get('[type="text"]').clear().type('Maria Klarra')
        cy.get('[type="email"]').clear().type('teste@teste.com')
        cy.get('[type="tel"]').clear().type('1234578')
        cy.get('.alterar').click()
    })
    it('Deve excluir contato', () => {
        cy.get('.delete').first().click()
    })
})


