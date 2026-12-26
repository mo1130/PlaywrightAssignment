import { expect, test } from "@playwright/test";
import path from "path"; //to import this we have added tsconfig.json file and added "moduleResolution": "node" in compilerOptions


test("to automate file upload", async({page})=>{

await page.goto("https://leafground.com/file.xhtml");       

await page.locator('input[type="file"]').first().setInputFiles(path.join(__dirname,"../../testData/imageUpload.png"));

await expect(page.getByText("imageUpload.png")).toBeVisible();

await page.waitForTimeout(10000);


});