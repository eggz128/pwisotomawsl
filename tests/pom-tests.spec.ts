import { test, expect } from '@playwright/test'
import { HomePOM } from './poms/homepom';
import { AuthPOM } from './poms/authpom';
import { AddRecordPOM } from './poms/AddRecordPOM';


test('Traditional test', async ({ page }) => { //Mixes locators, interactions and assertions
    //Lots of 'noise' obscuring what the test is actually 'trying to do' 
    await page.goto('https://www.edgewordstraining.co.uk/webdriver2/');
    await page.getByRole('link', { name: 'Login To Restricted Area' }).click();
    test.step('Login', async () => {
        await page.getByRole('row', { name: 'User Name?' }).locator('#username').click();
        await page.getByRole('row', { name: 'User Name?' }).locator('#username').fill('edgewords');
        await page.locator('#password').click();
        await page.locator('#password').fill('edgewords123');
        await page.getByRole('link', { name: 'Submit' }).click();
    }, { box: true })
    await expect(page.locator('h1')).toContainText('Add A Record To the Database');
});

test('POM style test', async ({ page }) => { //Test intent is a lot clearer just from reading the code
    await page.goto('https://www.edgewordstraining.co.uk/webdriver2/');
    const homePage = new HomePOM(page); //Init an object to interact with the home page
    await homePage.goLogin(); //Use service methods

    const authPage = new AuthPOM(page); //Now on new page, init the appropriate object
    //Can use 'low level' service methods
    //   await authPage.setUsername('edgewords');
    //   await authPage.setPassword('edgewords123');
    //   await authPage.submitForm();
    await authPage.doLogin('edgewords', 'edgewords123'); //Or a higher level helper

    const addRecordPage = new AddRecordPOM(page); //On new page = time to test. Do not assert in POM. Get data from (POM)page and assert on that data here in test.
    const headingText = await addRecordPage.getHeading(); //Warning: possible race - could get wrong (old) h1 if we are still on the old page
    expect(headingText).toBe('Add A Record To the Database'); //*This does not retry*. Once the text is captured its value is fixed, and asserted against.

    //So here's a retryable version with a custom expect:
    expect.poll(async () => {
        const heading = await addRecordPage.getHeading();
        return heading; //When run in debug you will see it(/may) captures "Access and authentication" - the old page - initially
    }, { //Optional config object
        message: "Wrong heading", //Optional message
        timeout: 10000, //Optional timeout (overrides default expect timeout)
        intervals: [500, 1000, 2000, 4000] //Custom polling schedule in ms. Default is [100, 250, 500, 1000]
    }
    ).toEqual('Add A Record To the Database');

});

test('OR style test', async ({ page }) => { //Alternatively maybe the test *is* responsible for interactions. Just use the class(es) as Object Repositories for elements on that page
    await page.goto('https://www.edgewordstraining.co.uk/webdriver2/');
    const homePage = new HomePOM(page);
    await homePage.goLogin();
    const authPage = new AuthPOM(page);
    await authPage.usernameTextBox.fill('edgewords');
    await authPage.passwordTextBox.fill('edgewords123');
    await authPage.submitBtn.click();
});