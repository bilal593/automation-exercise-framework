const { test, expect } = require('../../../src/fixtures/page.fixture');
const env = require('../../../src/utils/env');

test.describe('LoginPage @smoke', () => {
  test('login page loads and displays the login section', async ({ loginPage }) => {
    await loginPage.openLoginPage();
    const isLoginFieldVisible = await loginPage.isLoginSectionAvailable();
    expect(isLoginFieldVisible).toBe(true);
  });

  //Successful login test
  test('Test Case 2: Login User with correct email and password', async ({ loginPage }) => {
    await loginPage.openLoginPage();
    await loginPage.login(env.testUserEmail, env.testUserPassword);
    const isLoggedIn = await loginPage.header.isLoggedIn();
    expect(isLoggedIn).toBe(true);
  });
  //login using invalid creds
  test('Test Case 3: Login User with incorrect email and password', async ({ loginPage }) => {
    await loginPage.openLoginPage();
    await loginPage.login('test@example.com', 'password');

    const loginErrorMessage = await loginPage.getLoginErrorMessage();
    expect(loginErrorMessage).toContain('Your email or password is incorrect!');

    const loginMessage = await loginPage.isLoginErrorMessageVisible();
    expect(loginMessage).toBe(true);
  });

  test('Test Case 4: Logout User', async({loginPage})=>{
    await loginPage.openLoginPage();
    await loginPage.login(env.testUserEmail, env.testUserPassword);
    await loginPage.header.logout();
    const isLoggedIn = await loginPage.header.isLoggedIn();
    expect(isLoggedIn).toBe(false); 
  })
  
});