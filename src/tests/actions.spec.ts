import test from "@playwright/test";


test("Right Click Test", async({page})=>{
    await page.goto("https://swisnl.github.io/jQuery-contextMenu/demo.html");
    await page.getByText("right click me" , {exact: true}).click({button:'right'});
    await page.getByText("Edit" , {exact: true}).waitFor({state:'visible'});
    await page.getByText("Edit" , {exact: true}).click();
})

test("Level 4 click Test", async({page})=>{
    await page.goto("https://www.bigbasket.com/");
    await page.getByRole('button', { name: 'Shop by Category' , exact:true }).last().click();
    await page.waitForTimeout(2000);
    await page.locator(`a:has-text("Beverages")`).last().waitFor({state:'visible'});
    await page.locator(`a:has-text("Beverages")`).last().hover();
    await page.locator(`a:has-text("Tea")`).first().waitFor({state:'visible'});
    await page.locator(`a:has-text("Tea")`).first().hover();
    await page.locator(`a:has-text("Green Tea")`).last().waitFor({state:'visible'});
    await page.locator(`a:has-text("Green Tea")`).last().click();
})