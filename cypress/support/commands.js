Cypress.Commands.add('fillMandatoryFieldsAndSubmit', (data = {
    firstName: 'Jose',
    lastName: 'Melo',
    email: 'jose@gmail.com',
    phone: '11999999999',
    openTextArea: 'observação2'
}) => {
    cy.get('#firstName').type(data.firstName)
    cy.get('#lastName').type(data.lastName)
    cy.get('#email').type(data.email)
    cy.get('#open-text-area').type(data.openTextArea)
    cy.get('#phone').type(data.phone)
})
    