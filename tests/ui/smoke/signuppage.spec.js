const { test, expect } = require('../../../src/fixtures/page.fixture');
const env = require('../../../src/utils/env');
const { faker } = require('@faker-js/faker');
const { HeaderComponent } = require('../../../src/components/header.component');
const { SignUpPage } = require('../../../src/pages/signup.page');

// Cleanup: Delete account after signup and logged in
test.describe('SignUpPage', () => {
  test.afterEach(async ({ page }) => {
    const header=new HeaderComponent(page);
    const signUpPage = new SignUpPage(page);
if(await signUpPage.signUpAccountCreatedMessage.isVisible()){
  await signUpPage.continueAfterSignup();
}
    const isLoggedIn = await header.isLoggedIn();
    if(isLoggedIn){
      await signUpPage.deleteAccount();
  await signUpPage.continueAfterDeletion();
    }
  });
//sign up form and page
test('Test Case 1: Register User', async ({ loginPage,signUpPage }) => {
  const uniqueEmail = faker.internet.email();
    await loginPage.initiateSignUp('John Doe', uniqueEmail);

  await signUpPage.fillAccountDetails({
  gender: 'Mr',
  password: 'password123',
  firstName: 'Johnny',
  lastName: 'Doe',
  address: '123 Main St',
  state: 'Canada',
  city: 'Toronto',
  zipCode: '90001',
  phoneNumber: '1234567890',
});
  await signUpPage.submitSignUpForm();
  const confirmationMessage = await signUpPage.getSignUpConfirmationMessage();
  expect(confirmationMessage).toBe(true);
});
//Signup using duplicate email
  test('Test Case 5: Register User with existing email', async ({ loginPage }) => {
    await loginPage.openLoginPage();
    await loginPage.initiateSignUp('John doe', env.testUserEmail);
    const dupSignUpError =await loginPage.signUpErrorVisible();
    expect(dupSignUpError).toBe(true);
  });
});