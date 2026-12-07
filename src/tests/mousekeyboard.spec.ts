import test from "@playwright/test";

test("Drag & Drop Test", async({page})=>{
    await page.goto("https://www.globalsqa.com/demo-site/draganddrop/");
    let source = page.frameLocator('iframe[src="../../demoSite/practice/droppable/photo-manager.html"]').getByRole('img', { name: 'Planning the ascent' });

    let dest = page.frameLocator('iframe[src="../../demoSite/practice/droppable/photo-manager.html"]').locator('#trash');

    await source.dragTo(dest);

})

test("Keyboard Press Test", async({page})=>{
    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/login");
    await page.getByRole("textbox", {name:"E-Mail Address"}).fill("nityaranjan190592@gmail.com");
    await page.getByRole("textbox",{name:"Password"}).fill("Selenium@123");
    await page.getByRole("textbox",{name:"Password"}).press('Enter');

})

test("Test Keyboard Tab Sequence" , async({page})=>{
    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register");
    let firstName = page.getByRole('textbox',{name:'First Name'});
    await firstName.fill("Amit");
    await firstName.press("Tab");
    await page.keyboard.type("Pradhan");

    await page.keyboard.press("Tab");
    await page.keyboard.type(`amit${Date.now()}@gmail.com`);

    await page.keyboard.press("Tab");
    await page.keyboard.type("7303709376");

    await page.keyboard.press("Tab");
    await page.keyboard.type("Selenium@123");

    await page.keyboard.press("Tab");
    await page.keyboard.type("Selenium@123");

    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");

    await page.keyboard.press('Space');
    await page.keyboard.press("Tab");
    await page.keyboard.press("Enter");

})