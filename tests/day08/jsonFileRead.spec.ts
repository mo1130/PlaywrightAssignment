import test from "@playwright/test";
import userData from "../../testData/userData.json";




test("to read data from json file", async({page})=>{

await page.goto(userData[0].url);
await page.locator("//input[@id='username']").fill(userData[0].userName);
await page.locator("//input[@id='password']").fill(userData[0].password);
await page.locator("//input[@class='decorativeSubmit']").click();
await page.locator("//a[contains(text(),'CRM/SFA')]").click();
await page.locator("//a[contains(text(),'Leads')]").click();
await page.locator("//a[contains(text(),'Create Lead')]").click();
await page.locator("#createLeadForm_companyName").fill("TestLeaf");
await page.locator("#createLeadForm_firstName").fill("mohan");
await page.locator("#createLeadForm_lastName").fill("k");


});