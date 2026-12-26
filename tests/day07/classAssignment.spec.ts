import test, { expect } from "@playwright/test";

test("Automate Frame and Alert Handling", async ({ page }) => {
  await page.goto("https://www.w3schools.com/js/tryit.asp?filename=tryjs_confirm");
  

  page.on("dialog", async(dialogAlert)=>{
    console.log("alert type is: " + dialogAlert.type());
    console.log("alert message is: " + dialogAlert.message());
    console.log("default value is: " + dialogAlert.defaultValue());
    await dialogAlert.accept();
  });

  await page.frameLocator("//iframe[@id='iframeResult']").getByRole("button", { name: "Try it" }).click();

 const alertSuccessMessage= page.frameLocator("//iframe[@id='iframeResult']").getByText("You pressed OK!");
 await expect(alertSuccessMessage).toBeVisible();
  

});
