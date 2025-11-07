import { test, expect } from '@playwright/test'

test.describe.configure({mode: 'serial'})

test.beforeAll(async () => {
  console.log('1Runs once before any tests get to execute in this file')
})

test.beforeEach(async ({ page }) => {
  await page.goto('https://www.google.com');
  console.log('1Runs before each and every test in this file')
})

test.afterEach(async ({ page }) => {
  
  console.log("1Runs after each and every test in this file")
})

test.afterAll(() => {
  console.log("1Runs just before exiting this file")
})

test.describe('A test suite', async () => {

  test.beforeAll(async () => {
    console.log('2Runs once before any tests get to execute in this file')
  })

  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.google.com');
    console.log('2Runs before each and every test in this file')
  })

  test.afterEach(async () => {
    
    console.log("2Runs after each and every test in this file")
  })

  test.afterAll(() => {
    console.log("2Runs just after all tests here have exited and before exiting this file")
  })

  test('Navigation', async ({ page }) => {

    await page.goto('/webdriver2', { waitUntil: 'load' }); //No options object needed - this is the default
    const loginLink = page.getByRole('link', { name: 'Login To Restricted Area' });
    await loginLink.click(); //Triggers navigation to new web page
    await page.waitForLoadState(); //Not usually needed, but can explicitly wait for browser to fire page load event
    await page.goBack(); //See also goForward()

    await page.pause(); //Code based breakpoint that is honoured when executing headed and/or in pw debug mode


    await page.waitForLoadState(); //Not usually needed
    await loginLink.click();  //Equivalant WebDriver test would fail with StaleElementReference
    //But PW does a fresh search(and wait) for each interaction - it doesnt re-use the previously found element
    await page.close(); //Closes the browser tab/window - but really no need to. PW can reuse open browsers with a fresh context per test.

  });

  test.describe('An inner suite ', { tag: '@Bob' }, async () => {




    test('Actions and assertions', async ({ page }) => {

      //Custom slow expect
      const slowExpect = expect.configure({ timeout: 7000 });

      await page.goto('/webdriver2/docs/forms.html');

      await expect.soft(page).toHaveTitle('FormsXXX', { timeout: 7000 }); //Omit "soft" for normal hard-fail assertion behaviour 
      await slowExpect.soft(page).toHaveTitle('Forms'); //Custom slow expect defined above


      await expect(page).toHaveURL(/forms\.html$/);
      await expect(page.locator('h1')).toHaveText('Forms')
      //await page.locator('#textInput').click({delay: 500, button: 'right', modifiers: ['Shift','Control'], position: {x: 0 , y: 0}});
      await page.locator('#textInput').fill('Steve Powell');
      //await expect(page.locator('#textInput')).toHaveText('Steve Powell'); //Fails because <input> has no inner text to check
      await expect(page.locator('#textInput')).toHaveValue('Steve Powell'); //Instead check value
      await page.locator('#textInput').fill('Stephen'); //Fill auto replaces text
      //await page.locator('#textInput').clear(); //Can clear - but fill does it anyway
      await page.locator('#textInput').pressSequentially(' Powell', { delay: 500 }); //Append and type slowly
      await page.locator('#textInput').press('Tab') //Tab to next field
      //await page.waitForTimeout(5000); //Did we tab to the next form element?
      await page.locator('#textArea').click();
      await page.locator('#textArea').fill('was\nhere\n');
      await page.locator('#checkbox').check(); //Force on - if already on, will remain on
      await page.locator('#checkbox').uncheck(); //Force off
      await page.locator('#checkbox').click(); //toggle checkbox state
      await page.locator('#select').selectOption('Selection Two');
      await page.locator('#select').selectOption({ index: 2 }); //Select by index
      await page.locator('#two').check();
      await expect(page.locator('input[type=radio]')).toHaveCount(3);
      await page.locator('#password').click();
      await page.locator('#password').fill('password');

      //Will fail on first run, but will generate the "golden" sample/reference image for future runs
      await expect(page.locator('#textInput')).toHaveScreenshot('textbox.png', { //The "golden sample" in github is a Firefox image that has been renamed and cropped to the same size as chromium produces - it should fail when the test runs with chromium
        threshold: 0.0, //Allowable colour variance 0-1
        maxDiffPixelRatio: 0.0, //Allowable different pixels 0-1
        //maxDiffPixels : 100 //Exact number of pixel allowed to differ
      }) //Will still fail regardless if the image sizes don't match

      //await expect(page.locator('#textInput')).toHaveText('Steve Powell'); //NO. <input> can't have a closing tag, therefore no inner text
      await expect(page.locator('#textInput')).toHaveValue('Stephen Powell');

      await expect(page.getByRole('heading')).toMatchAriaSnapshot(`- heading "Forms" [level=1]`);


      await expect(page.locator('body')).toMatchAriaSnapshot(`
    - list:
      - listitem:
        - link "Home":
          - /url: index.html
      - listitem:
        - link "Basic HTML":
          - /url: basicHtml.html
      - listitem:
        - link "Forms":
          - /url: forms.html
      - listitem:
        - link "Dynamic Content":
          - /url: dynamicContent.html
      - listitem:
        - link "CSS/XPath":
          - /url: cssXPath.html
    - heading "Forms" [level=1]
    - paragraph: This form has an id of theForm.
    - table:
      - rowgroup:
        - row "Text Input with id/name textInput * Stephen Powell":
          - cell "Text Input with id/name textInput *"
          - cell "Stephen Powell":
            - textbox: Stephen Powell
        - row "Text Area with id/name textArea was here":
          - cell "Text Area with id/name textArea"
          - cell "was here":
            - textbox: was here
        - row "Checkbox with id/name checkbox":
          - cell "Checkbox with id/name checkbox"
          - cell:
            - checkbox [checked]
        - row "Select with id/name select Selection Three":
          - cell "Select with id/name select"
          - cell "Selection Three":
            - combobox:
              - option "Selection One"
              - option "Selection Two"
              - option "Selection Three" [selected]
        - row "Radio buttons with id/name radio One Two Three":
          - cell "Radio buttons with id/name radio"
          - cell "One Two Three":
            - radio
            - radio [checked]
            - radio
        - row "Password input with id/name password password":
          - cell "Password input with id/name password"
          - cell "password":
            - textbox: password
        - row "File selector with id/name file Choose File":
          - cell "File selector with id/name file"
          - cell "Choose File":
            - button "Choose File"
        - row "Submit Clear":
          - cell
          - cell "Submit Clear":
            - link "Submit":
              - /url: "#"
            - link "Clear":
              - /url: "#"
        - row "* Mandatory field.":
          - cell "* Mandatory field."
    - text: /©\\d+ Edgewords Limited/
    `);


      //await page.getByRole('link', { name: 'Submit' }).click();
      //await expect(page.getByRole('rowgroup')).toContainText('Steve Powell');
    });




    test('drag drop slider', async ({ page }) => {
      await page.goto('https://www.edgewordstraining.co.uk/webdriver2/docs/cssXPath.html')

      await page.locator('#apple').scrollIntoViewIfNeeded();
      //Dragging 'outside' of an element normally fails due to 'actionability' checks. force:true tells Playwright just to do the action skipping any checks.
      // await page.dragAndDrop('#slider a', '#slider a', {targetPosition: {x: 100, y:0},force: true}) //While this moves the gripper it wont change the size of the apple - this is due to the JS on the page that does the resizing not firing properly for large movements
      //So instead do lots of little jumps. Just make sure that you 'jump' far enough to get 'outside' the gripper each time
      await page.dragAndDrop('#slider a', '#slider a', { targetPosition: { x: 20, y: 0 }, force: true })
      await page.dragAndDrop('#slider a', '#slider a', { targetPosition: { x: 20, y: 0 }, force: true })
      await page.dragAndDrop('#slider a', '#slider a', { targetPosition: { x: 20, y: 0 }, force: true })
      await page.dragAndDrop('#slider a', '#slider a', { targetPosition: { x: 20, y: 0 }, force: true })
      //We should probably write a custom function for this 'lots of little jumps' drag and drop... e.g. 
      //   await smoothDrag(page, '#slider a', 200, 5); //ToDo: write this function. 200 is the distance to move, 5 is the number of "jumps"

    })


    test('Capturing Text', async ({ page }) => {
      await page.goto("https://www.edgewordstraining.co.uk/webdriver2/docs/forms.html");
      await page.locator('#textInput').fill("Hello World");

      let textPromise = page.locator('#right-column').textContent();
      console.log("Without 'await'ing textContent() you get a 'promise' of the future text, not the actual text");
      console.log(await textPromise);

      let rightColText = await page.locator('#right-column').textContent(); //Includes whitespace in HTML file

      console.log("The right column text is with textContent is: " + rightColText);

      rightColText = await page.locator('#right-column').innerText(); //Captures text after browser layout has happened (eliminating most whitespace)

      console.log("The right column text is with innertext is: " + rightColText);

      let textBoxText: string = await page.locator('#textInput').textContent() ?? ""; //TS: if textContent() returns null, retuen empty string "" instead
      console.log("The text box contains" + textBoxText); //blank as <input> has no inner text

      //Using generic $eval to get the browser to return the INPUT text
      //This will *not* retry or wait
      textBoxText = await page.$eval('#textInput', (el: HTMLInputElement) => el.value); //el is an in browser HTML element - not a Playwright object at all.
      console.log("The text box actually contains: " + textBoxText);

      await page.$eval('#textInput', elm => {
        console.log(typeof (elm)); //Writes to browser's console! Not NodeJS console.
      });

      await page.locator('#textInput').evaluate(elm => { //using locator().evaluate() the locator will be retried if no element found
        console.log(elm); //Also outputs to browser console.
      });

      expect(textBoxText).toBe("Hello World");
      await expect(page).toHaveTitle("Forms", { timeout: 5000 }) //Override global config with a custom expect timeout
    });

  });

  test('Generic methods', { tag: ['@RunMe', '@Smoke'] }, async ({ page }) => {
    await page.goto("https://www.edgewordstraining.co.uk/webdriver2/docs/forms.html")

    const menuLinks = await page.$$eval('#menu a', (links) => links.map((link) => link.textContent))
    console.log(`There are ${menuLinks.length} links`)

    console.log("The link texts are:")

    for (const iterator of menuLinks) {
      console.log(iterator?.trim())
    }

    //Preferred - using retry-able Playwright locators
    const preferredLinks = await page.locator('#menu a').all();
    for (const elm of preferredLinks) {
      // const elmtext = await elm.textContent();
      // const elmtexttrimmed = elmtext?.trim();
      console.log(`${await elm.textContent().then(text => { return text?.trim() })}`)
    }
  });


  test('Waits ', async ({ page }) => {
    page.setDefaultTimeout(7000); //Sets default action timeout for this test
    await page.goto('http://www.edgewordstraining.co.uk/webdriver2/');
    await page.getByRole('link', { name: 'Access Basic Examples Area' }).click();
    await page.getByRole('link', { name: 'Dynamic Content' }).click();
    await page.locator('#delay').click();
    await page.locator('#delay').fill('5', { timeout: 1000 }); //Override action timout for this step - beats above default config, and timeout in playwright.config.ts
    await page.getByRole('link', { name: 'Load Content' }).click();
    //await page.locator('#image-holder > img').click(); //Using default timeout
    ///await page.locator('#image-holder > img').click({timeout: 16000}); //Action timeout override for just this step
    //await page.waitForSelector('#image-holder > img', {timeout: 16000}); //Wait for an element before continuing
    //await page.waitForSelector('#spinner-holder > img:nth-child(1)', {state: 'hidden'}) //Wait for an element to go invisible before continuing
    await page.locator('#image-holder > img').waitFor({ timeout: 10000 });
    await page.locator('#image-holder > img').click();
    await page.getByRole('link', { name: 'Home' }).click();

  })

  test("Waiting for a pop up window @RunMe", async ({ page, context }) => {

    await page.goto("https://www.edgewordstraining.co.uk/webdriver2/docs/dynamicContent.html")

    //[a,b] = [10,20] - aray destructuring syntax will assign a=10 b=20
    //Below we discard the second promise return value - we only need the first which gets us a handle to the new page
    const [newSpawnedPage] = await Promise.all([ //When these two "future" actions complete return the new page fixture
      context.waitForEvent('page'),
      page.locator("#right-column > a[onclick='return popUpWindow();']").click()
    ])

    await page.waitForTimeout(2000); //Essentially a Thread.sleep(2000); - try to avoid this as other wait types can exit early if condition is met


    const closeBtn = newSpawnedPage.getByRole('link', { name: 'Close Window' })
    await closeBtn.click();

    await page.getByRole('link', { name: 'Load Content' }).click();

  });

});


test('Test steps @RunMe', async ({ page }) => {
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