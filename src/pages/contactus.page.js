const { BasePage } = require('./base.page');
const { HeaderComponent } = require('../components/header.component');

class ContactUsPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.header = new HeaderComponent(page);
    // ContactUsPage-specific locators only.
    this.contactFormTitle = page.getByRole('heading', { name: 'Get In Touch' });
    this.contactFormName= page.locator("input[placeholder='Name']");
    this.contactFormEmail = page.locator("input[data-qa='email']");
    this.contactFormSubject = page.getByPlaceholder('Subject');
    this.contactFormMessage = page.getByPlaceholder('Your Message Here');
    this.contactFormUploadFile = page.locator('input[type="file"]');
    this.contactFormSubmitButton = page.getByRole('button', { name: 'Submit' });
    this.contactFormSuccessMessage = page.locator('div.status.alert.alert-success');
}

async openContactPage(){
    await this.navigate('/contact_us');
    await this.waitForPageLoad();
}

async isGetInTouchVisible(){
    return this.contactFormTitle.isVisible();
}
async fillContactForm({name,email,subject,message,filePath}){
    await this.contactFormName.fill(name);
    await this.contactFormEmail.fill(email);
    await this.contactFormSubject.fill(subject);
    await this.contactFormMessage.fill(message);
    await this.contactFormUploadFile.setInputFiles(filePath);
    this.page.once('dialog', async dialog => {
        await dialog.accept();
    });
    await this.contactFormSubmitButton.click();
}
async successMessageAfterContactVisible(){
    return this.contactFormSuccessMessage.isVisible();
}
}
module.exports = { ContactUsPage };