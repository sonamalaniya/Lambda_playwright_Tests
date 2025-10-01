import {chromium, test, expect} from '@playwright/test'

test("Login test demo",async () => {

    const browser = await chromium.launch({
        headless: false
    });
    
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://ecommerce-playground.lambdatest.io/");
    await page.hover('//*[@id="widget-navbar-217834"]/ul/li[6]/a/div/span');
    //await page.click("text=Login");
    await page.click("'Login'")
    await page.fill('#input-email', "koushik350@gmail.com")
    await page.fill('#input-password', 'Pass123$');  
    await page.click("input[value='Login']")

    await page.waitForTimeout(5000);
    // Assertion: check if error message is visible---->
    // const errorMessage = await page.textContent('.alert-danger'); 
    //console.log("Error message is:", errorMessage);
    //await expect(page.locator('.alert-danger')).toContainText("Warning");
    // Assert that the error message contains expected text
    // await expect(page.locator('.alert-danger')).toContainText("Warning");
    // await browser.close();

    // const page1 = await context.newPage();
    // await page1.goto("https://ecommerce-playground.lambdatest.io/index.php?route=account/login")

    // await page.waitForTimeout(5000);


    const newcontext = await browser.newContext();

    const newPage = await newcontext.newPage();
    await newPage.goto("https://ecommerce-playground.lambdatest.io/index.php?route=account/account")

    await newPage.waitForTimeout(5000);


})