import { test, expect } from '@playwright/test';

test('Screenshots', {tag: ['@smoke'],
     annotation: [{type: 'issueID',description: 'https://bugzilla.edgewords.co.uk/issueid/1234'}]}
     ,async({page, browserName}, testInfo)=>{
    
        await page.goto('https://www.edgewordstraining.co.uk/webdriver2/docs/basicHtml.html');
        const screenshot = await page.screenshot(); //Capture screenshot bitmap in variable. Note there is not an easy way to assert on this currently. See workaround test.
        await page.screenshot({ path: './manualscreenshots/screenshot-viewport.png' });
        await page.screenshot({ path: './manualscreenshots/screenshot-fullpage.png', fullPage: true });

        const htmlTable = page.locator('#htmlTable');
        await htmlTable.screenshot({ path: './manualscreenshots/screenshot-table.png' }); //Just the table, not the whole page

        await page.locator('#htmlTable').screenshot({
            path: './manualscreenshots/highlight-htmltable.png',
            mask: [page.locator('#TableVal2')], //Redact or highlight this element
            maskColor: 'rgba(214, 21, 179,0.5)', //default mask colour is magenta #ff00ff
            style: `#htmlTable tr:nth-child(3) {border: 10px solid red}
            table#htmlTable {border-collapse: collapse}
    ` //HTML table rows cannot have a border unless the table's border collapse model is set to collapse
        })

        if (browserName === "chromium") { //PDF generation only works on Chromium browsers, and can be headless/headed (error is misleading)
            await page.pdf({ path: './manualscreenshots/printed.pdf' })
        }


        console.log("Appears in std out section of the report") //In report at bottom, displayed in terminal at run time
        //Attaching arbitary data to the report.
        await testInfo.attach('Write some arbitary text to the report', { body: 'Hello World', contentType: 'text/plain' });
        await testInfo.attach('Masked Screenshot', { path: './manualscreenshots/highlight-htmltable.png', contentType: 'image/png' });
        await testInfo.attach('Screenshot from variable', { body: screenshot, contentType: 'image/png' });
})