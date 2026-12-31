import { salesforceLoginPage } from "./salesforceLoginPage";


export class salesforceHomePage extends salesforceLoginPage{



async verifyHomePage(){
const isHomeVisible = await this.sfPage.getByRole("link", { name: "Home" }).first().isVisible();
    if (isHomeVisible) {
        console.log('Sales force Home page is visible');
    }
    else {
        console.log('Sales force Home page is not visible');
    }

    await this.sfPage.getByRole("button", { name: "View profile" }).click();
    await this.sfPage.getByRole("link", { name: "Log Out" }).click();

}




}