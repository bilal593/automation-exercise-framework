const { BasePage } = require("./base.page")
const {HeaderComponent} = require("../components/header.component")

class SignUpPage extends BasePage {
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        super(page);
        this.header = new HeaderComponent(page);
    //SignUpPage-specific locators only.
    this.genderRadioButton = page.locator('#id_gender1');
    this.signUpPasswordInput=page.locator("input[data-qa='password']");
    this.signUpFirstName=page.locator("input[data-qa='first_name']");
    this.signUpLastName=page.locator("input[data-qa='last_name']");
    this.signUpAddress=page.locator("input[data-qa='address']");
    this.signUpCountry=page.locator("select[data-qa='country']");
    this.signUpState=page.locator("input[data-qa='state']");
    this.signUpCity=page.locator("input[data-qa='city']");
    this.signUpZipCode=page.locator("input[data-qa='zipcode']");
    this.signUpPhoneNumber=page.locator("input[data-qa='mobile_number']");
    this.signUpSubmitButton=page.locator("button[data-qa='create-account']");
    this.continueAfterSignupBtn=page.locator("a[data-qa='continue-button']");
    //SignUp Confirmation locators
    this.signUpAccountCreatedMessage=page.locator("h2[data-qa='account-created']");
    //Account deletion locators
    this.accountDeletedMessage=page.locator("h2[data-qa='account-deleted']");
    this.continueAfterAccountDeletionbtn=page.locator("a[data-qa='continue-button']");
    }


    //SignUp Methods
    async fillAccountDetails({gender,password,firstName,lastName,address,state,city,zipCode,phoneNumber})
    {
        await this.genderRadioButton.check();
        await this.signUpPasswordInput.fill(password);
        await this.signUpFirstName.fill(firstName);
        await this.signUpLastName.fill(lastName);
        await this.signUpAddress.fill(address);
        await this.signUpCountry.selectOption({label: 'Canada'});
        await this.signUpState.fill(state);
        await this.signUpCity.fill(city);
        await this.signUpZipCode.fill(zipCode);
        await this.signUpPhoneNumber.fill(phoneNumber);
    }
    async submitSignUpForm(){
        await this.signUpSubmitButton.click();
    }
    async getSignUpConfirmationMessage(){
        return this.signUpAccountCreatedMessage.isVisible();
    }
    async continueAfterSignup(){
        await this.continueAfterSignupBtn.click();
    }
    //Account deletion after sign up
 async deleteAccount(){
    await this.header.deleteAccountLink.click();
}
async isAccountDeletedVisible(){
    return this.accountDeletedMessage.isVisible();
}
async continueAfterDeletion(){
    await this.continueAfterAccountDeletionbtn.click();
}
}
    module.exports = {SignUpPage};