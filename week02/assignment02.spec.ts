import { test } from '@playwright/test';

test('Login to salesforce application', async ({ page }) => {

    await page.goto('https://login.salesforce.com/?login=1');
    await page.getByRole('textbox', { name: 'Username' }).fill('mohanraj2997@gmail.com');
    await page.getByRole('button', { name: 'Log In' }).click();
    await page.getByRole('textbox', { name: 'Password' }).fill('ValidPW@123');
    await page.getByLabel('Remember me').click();
    
    const isForgotPasswordVisible = await page.getByRole('link', { name: 'Forgot Your Password?' }).isVisible();
    if (isForgotPasswordVisible) {
        console.log('Forgot Your Password? link is visible in login screen');
    }
    else {
        console.log('Forgot Your Password? link is not visible in login screen');
    }

    await page.getByRole('button', { name: 'Log In' }).click();

    //await page.pause();

    const isHomeVisible = await page.getByRole("link", { name: "Home" }).first().isVisible();
    if (isHomeVisible) {
        console.log('Sales force Home page is visible');
    }
    else {
        console.log('Sales force Home page is not visible');
    }

    await page.getByRole("button", { name: "View profile" }).click();
    await page.getByRole("link", { name: "Log Out" }).click();

});