import { expect } from '@playwright/test';
import { test } from './my-test';
import { HomePOM } from './poms/homepom';
import { AuthPOM } from './poms/authpom';
import { AddRecordPOM } from './poms/AddRecordPOM';
import credentials from './test-data/credentials.json'

test('Env vars', async ({ page }) => {
    await page.goto('https://www.edgewordstraining.co.uk/webdriver2/');
    const homePage = new HomePOM(page);
    await homePage.goLogin();
    const authPage = new AuthPOM(page);
    await authPage.doLogin(process.env.USER_NAME ?? "", process.env.PASSWORD ?? "");
    const addRecordPage = new AddRecordPOM(page);
    const headingText = await addRecordPage.getHeading(); //Warning: possible race - could get wrong (old) h1
    expect(headingText).toBe('Add A Record To the Database');
});


for (const creds of credentials) {

    test(`Data driven via JSON using username ${creds.username}`, async ({ page }) => {
        await page.goto('https://www.edgewordstraining.co.uk/webdriver2/');
        const homePage = new HomePOM(page);
        await homePage.goLogin();
        const authPage = new AuthPOM(page);
        await authPage.doLogin(creds.username, creds.password);
        const addRecordPage = new AddRecordPOM(page);
        const headingText = await addRecordPage.getHeading(); //Warning: possible race - could get wrong (old) h1
        expect(headingText).toBe('Add A Record To the Database');
    });
}

test('Project Params', async ({ page, person }) => {
    await page.goto('https://www.edgewordstraining.co.uk/webdriver2/');
    const homePage = new HomePOM(page);
    await homePage.goLogin();
    const authPage = new AuthPOM(page);
    await authPage.doLogin(person, 'edgewords123');
    const addRecordPage = new AddRecordPOM(page);
    const headingText = await addRecordPage.getHeading(); //Warning: possible race - could get wrong (old) h1
    expect(headingText).toBe('Add A Record To the Database');
});
