import { test, expect } from '@playwright/test';

//Recorded test (with added comments)
test('Login test', async ({ page }) => {
  await page.goto('https://www.edgewordstraining.co.uk/webdriver2/');

  //Reccommended General Pattern:
  //TOOL - FIND SOMETHING IN PAGE - DO SOMETHING WITH FOUND OBJECT
  await page.getByRole('link', { name: 'Login to Restricted Area'}).click();
  //(Playwright page) - Find login link - click found link

  // Other tools generally commit to the same pattern - even if the API (methods and objects used) differ
  // Selenium WebDriver JS equivalent - follows same pattern
  // await driver.findElement(By.linkText('Login To Restricted Area')).click(); 
  // Cypress equivalent:
  // cy.contains('Login To Restricted Area').click();

  // Selenium IDE (Selenese - is table based, not really an API so doesnt really follow the pattern...):
  // | Command  | Target                        | Value |
  // | click    | link=Login To Restricted Area |       |


  // These steps find an element...then find another element inside...then do "something" with that inner element
  await page.getByRole('row', { name: 'User Name?' }).locator('#username').click();
  await page.getByRole('row', { name: 'User Name?' }).locator('#username').fill('edgewords');
  
  //await page.click('#password'); //This works (for now) - but doesnt follow the suggested pattern. I still see Co-pilot(/ChatGPT), Gemini, Claude etc often use this style (since the AI is trained on older code)
  await page.locator('#password').click(); //"Correct" way that follows the suggested pattern

  
  await page.locator('#password').fill('edgewords123');
  await page.getByRole('link', { name: 'Submit' }).click();

  //Check the login has completed successfully by ending the test with appropriate assertions
  await expect(page.getByRole('heading', { name: 'Add A Record To the Database' })).toBeVisible();
  await expect(page.locator('h1')).toContainText('Add A Record To the Database');


});


test('locators', async ({ page }) => {
  await page.goto('/webdriver2/'); //Full URL not required as base URL set in config file

  await page.getByRole('link', { name: 'LOGIN'}).click(); //name can be a sub-string (i.e. incomplete) match, and is case INsesitive by default
  //await page.getByRole('link', { name: 'LOGIN', exact: true}).click(); //FAILS - as now it is looking for an exact match (including case)
  //await page.getByRole('link', { name: /LOGIN.*/i}).click(); //You could also use a regular expression match - these are case sensitive by default, but can be made insensitive with /i flag


  // If an element will be used multiple times you can define the locator once and reference that after...
  // There is no need to "await" the initial locator definition - a search for the element is only performed when it is acted upon e.g. a click() or fill() -- that is when you need an "await"
  const usernameField = page.getByRole('row', { name: 'User Name?' }).locator('#username').describe("The username field");  //You can also optionally provide a "friendly" name/description for the locator to be used in the report
  await usernameField.click(); //Could be commented out and fill will still work - arguably a "real user" would click first however
  await usernameField.fill('edgewords');

  //Alternative ways of finding that username
  //const usernameField2 = page.locator('table.formTable').locator('input#username');
  const usernameField2 = page.locator('table.formTable >> input#username') //Equivalent to above
  // await usernameField2.click(); //Fails with a 'strict mode violation' because there are actually 2 matches for the given locator. Actions can only be performed against 1 match.
  await usernameField2.nth(0).click(); //Click the first (0th) match
  await usernameField2.first().click(); //Click the first match. See also: last()...
  await usernameField2.filter({visible:true}).click(); //Of the two matches, only one is actually visible (and thus able to be clicked).
  
  await page.locator('#password').click(); //CSS
  //await page.locator('css=#password').click(); //Also CSS - but explicily labeled as such
  //await page.locator('//*[@id="password"]').click(); //Using XPath equivalent
  await page.locator('#password').fill('edgewords123');

  await page.getByRole('link', { name: 'Submit' }).click();

  //Check the login has completed successfully by ending the test with appropriate assertions
  await expect(page.getByRole('heading', { name: 'Add A Record To the Database' })).toBeVisible();
  await expect(page.locator('h1')).toContainText('Add A Record To the Database');

});

test('all products', async ({ page }) => {

  await page.goto('https://www.edgewordstraining.co.uk/demo-site/');
  const newProducts = page.getByLabel('Recent Products');
  for (const prod of await newProducts.locator('h2:not(.section-title)').all()) { //gathers a collection of all() matching elements
    console.log(await prod.textContent()); //then loops over each individual matches logging the text
  }; //No need to await console, but you do need to await the locator. Or you will only get the "promise" of the text, not the actual text.

});

test('Locator Handler', async ({ page }) => {
  // Setup the handler.
  const cookieConsent = page.getByRole('heading', { name: 'Hej! You are in control of your cookies.' });
  await page.addLocatorHandler(
    cookieConsent, //Locator to watch out for
    async () => { //If spotted, what to do
      await page.getByRole('button', { name: 'Accept' }).click();
    }
    , //Optional arguments - can be omitted
    {
      times: 10, //How many times the locator may appear before the handler should stop handling the locator
      //By default Playwright will wait for the locator to no longer be visible before continuing with the test.
      noWaitAfter: true //this can be overridden however
    }
  );

  // Now write the test as usual. If at any time the cookie consent form is shown it will be accepted.
  await page.goto('https://www.ikea.com/');
  await page.getByRole('link', { name: "40 years of the IKEA meatball" }).click();
  await expect(page.getByRole('heading', { name: "40 years of having a ball" })).toBeVisible();

  //If you're confident the locator will no longer be found you can de-register the handler
  //await page.removeLocatorHandler(cookieConsent);
  //If the cookie consent form appears from here on it may cause issues with the test...
  await page.waitForTimeout(5000); //Big dumb wait before finishing the test
})