import { test } from "@playwright/test";
import { salesforceLoginPage } from "../../pages/salesforceLoginPage";
import {salesforceHomePage} from "../../pages/salesforceHomePage";


test("Saleforec Login: POM", async({page})=>{

const sfLoginPg= new salesforceLoginPage(page);
await sfLoginPg.loadURL("https://login.salesforce.com/?login=1");
await sfLoginPg.enterCredential("mohanraj2997@gmail.com","Newpw@4541140");
await sfLoginPg.clickLogin();

const sfHomePg= new salesforceHomePage(page);
await sfHomePg.verifyHomePage();

});