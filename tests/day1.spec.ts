import { test, expect } from '@playwright/test'; 

//Test method takes 2 arguments:
//1st is the name of the test ... 2nd is a function that contains the actual test code
test('First Test', async ({page})=>{ //Playwright Test will pass in a "page" fixture for use by the test
    //The page fixture automatically establishes a Web Browser to use (or a connection to an existing one to re-use if possible)
    //It also establishes a 'context' in the browser to use. Each test & run always gets a new fresh context.
    await page.goto('https://www.edgewordstraining.co.uk/demo-site/');
    //Without the "await" keyword the test may actually/technically finish "executing" before the effects of the test have had a chance to take place in the browser.
});



