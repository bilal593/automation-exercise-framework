const { BasePage } = require('./base.page');
const { HeaderComponent } = require('../components/header.component');

class LoginPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.header = new HeaderComponent(page);

    // LoginPage-specific locators only.
    this.loginFieldLabel = page.getByText('Login to your account');
    this.loginEmailInput = page.locator('input[data-qa="login-email"]');
    this.loginPasswordInput=    page.locator('input[data-qa="login-password"]');
    this.loginSubmitButton = page.locator('button[data-qa="login-button"]');
    this.loginErrorMessage = page.getByText('Your email or password is incorrect!');
    //Initiate SignUp Form locators
    this.signUpNameInput= page.locator('input[data-qa="signup-name"]');
    this.signUpEmailInput = page.locator('input[data-qa="signup-email"]');
    this.signUpSubmitButton = page.locator('button[data-qa="signup-button"]');
    //email exists locator
    this.emailExistsErrorMessage = page.getByText('Email Address already exist!');
  }

  //Login Methods
  async openLoginPage() {
    await this.navigate('/login');
    await this.waitForPageLoad();
  }
  async isLoginSectionAvailable() {
    return this.loginFieldLabel.isVisible();
  }
  async login(email, password) {
    await this.loginEmailInput.fill(email);
    await this.loginPasswordInput.fill(password);
    await this.loginSubmitButton.click();
  }
  async getLoginErrorMessage() {
    return this.loginErrorMessage.textContent();
  }
  async isLoginErrorMessageVisible() {
    return this.loginErrorMessage.isVisible();
  }
//Initiate SignUp Form Methods
async initiateSignUp(name, email) {
    await this.signUpNameInput.fill(name);
    await this.signUpEmailInput.fill(email);
    await this.signUpSubmitButton.click();
  }

  async signUpErrorVisible(){
    return this.emailExistsErrorMessage.isVisible();
  }
}

  module.exports = { LoginPage };