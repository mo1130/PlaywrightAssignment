import {test} from '@playwright/test'

test('validate the dropdown', async({page})=>{

//Login to the application
await page.goto("https://leaftaps.com/opentaps/control/main");
await page.locator("//input[@id='username']").fill("Demosalesmanager");
await page.locator("//input[@id='password']").fill("crmsfa");
await page.locator("//input[@class='decorativeSubmit']").click();
await page.locator("//a[contains(text(),'CRM/SFA')]").click();

//Navigate to create lead page and enter mandatory details
await page.locator("//a[contains(text(),'Leads')]").click();
await page.locator("//a[contains(text(),'Create Lead')]").click();
await page.locator("#createLeadForm_companyName").fill("TestLeaf");
await page.locator("#createLeadForm_firstName").fill("mohan");
await page.locator("#createLeadForm_lastName").fill("k");

//select dropdown value
//await page.locator("#createLeadForm_industryEnumId").selectOption({value:"IND_FINANCE"});
//await page.locator("#createLeadForm_industryEnumId").selectOption({label:"Health Care"});
await page.locator("#createLeadForm_industryEnumId").selectOption({index:10});

await page.waitForTimeout(5000);


//click create lead button
await page.locator("//input[@name='submitButton']").click();

});