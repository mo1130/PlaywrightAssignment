import {test} from '@playwright/test'

test('validate nested frames', async({page})=>{

    await page.goto("https://leafground.com/frame.xhtml");
    await page.frameLocator("[src='page.xhtml']").frameLocator("[src='framebutton.xhtml']").getByRole("button", { name: "Click Me" }).click();
    await page.waitForTimeout(5000);

});