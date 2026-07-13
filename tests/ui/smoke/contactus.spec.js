const { test, expect } = require('../../../src/fixtures/page.fixture');

test('Test Case 6: Contact Us Form', async ({ page, contactUsPage }) => {
    expect(await contactUsPage.isGetInTouchVisible()).toBe(true);

    await contactUsPage.fillContactForm({
        name: 'John Doe',
        email: 'johndoe@example.com',
        subject: 'Test Subject',
        message: 'Test Message',
        filePath: 'src/data/files/contactUsFile.txt'
    });
    expect(await contactUsPage.successMessageAfterContactVisible()).toBe(true);
});