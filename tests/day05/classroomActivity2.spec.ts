import {test} from '@playwright/test'

test('validate the checkbox', async({page})=>{

await page.goto("https://leaftaps.com/opentaps/control/main");
await page.locator("//input[@id='username']").fill("Demosalesmanager");
await page.locator("//input[@id='password']").fill("crmsfa");
await page.locator("//input[@class='decorativeSubmit']").click();
await page.locator("//a[contains(text(),'CRM/SFA')]").click();
await page.locator("//a[contains(text(),'Leads')]").click();
await page.locator("//a[contains(text(),'Create Lead')]").click();
await page.locator("#createLeadForm_companyName").fill("TestLeaf");
await page.locator("#createLeadForm_firstName").fill("mohan");
await page.locator("#createLeadForm_lastName").fill("k");

await page.locator("#createLeadForm_parentPartyId").fill("TestLeaf");
await page.locator("#createLeadForm_firstNameLocal").fill("mohan");
await page.locator("[name='lastNameLocal']").fill("k");
await page.locator("#createLeadForm_personalTitle").fill("mr");
await page.locator("#createLeadForm_generalProfTitle").fill("test");
await page.locator("#createLeadForm_departmentName").fill("testing");
await page.locator("#createLeadForm_annualRevenue").fill("100000");
await page.locator("#createLeadForm_numberEmployees").fill("100");
await page.locator("#createLeadForm_sicCode").fill("100");
await page.locator("#createLeadForm_tickerSymbol").fill("test");
await page.locator("#createLeadForm_description").fill("test");
await page.locator("#createLeadForm_importantNote").fill("test");
await page.locator("#createLeadForm_primaryPhoneCountryCode").fill("91");
await page.locator("#createLeadForm_primaryPhoneAreaCode").fill("044");
await page.locator("#createLeadForm_primaryPhoneExtension").fill("044");
await page.locator("#createLeadForm_primaryEmail").fill("mohan.k@testleaf.com");
await page.locator("#createLeadForm_primaryPhoneNumber").fill("1234567890");
await page.locator("#createLeadForm_primaryPhoneAskForName").fill("mohan");
await page.locator("#createLeadForm_primaryWebUrl").fill("www.testleaf.com");
await page.locator("#createLeadForm_generalToName").fill("mohan");
await page.locator("#createLeadForm_generalAttnName").fill("mohan");
await page.locator("#createLeadForm_generalAddress1").fill("chennai");
await page.locator("#createLeadForm_generalAddress2").fill("chennai");
await page.locator("#createLeadForm_generalCity").fill("chennai");
await page.locator("#createLeadForm_generalPostalCode").fill("600001");
await page.locator("#createLeadForm_generalPostalCodeExt").fill("600001");


await page.locator("//input[@name='submitButton']").click();

});