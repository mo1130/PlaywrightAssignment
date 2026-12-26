import test from "@playwright/test";

test("to automatte window handling", async({page,context})=>{

await page.goto("https://leafground.com/window.xhtml");

const newPageEventRef=context.waitForEvent("page");

await page.locator("//h5[text()='Click and Confirm new Window Opens']/following-sibling::button").click();

const newPage= await newPageEventRef;

await newPage.waitForLoadState();

await newPage.getByRole("textbox",{name:"E-mail Address"}).fill("playwright@automation.com");

await page.bringToFront();

});