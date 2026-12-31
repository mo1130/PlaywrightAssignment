import {Page} from "@playwright/test";

export class salesforceLoginPage{

sfPage: Page;


constructor(pg: Page) {
this.sfPage= pg;
}


async loadURL(url:string){
await this.sfPage.goto(url);
}

async enterCredential(userName:string, password:string){
    await this.sfPage.getByRole('textbox', { name: 'Username' }).fill(userName);
    await this.sfPage.getByRole('button', { name: 'Log In' }).click();
    await this.sfPage.getByRole('textbox', { name: 'Password' }).fill(password);
    await this.sfPage.getByLabel('Remember me').click(); 
}

async clickLogin(){
    await this.sfPage.getByRole('button', { name: 'Log In' }).click();
}













}