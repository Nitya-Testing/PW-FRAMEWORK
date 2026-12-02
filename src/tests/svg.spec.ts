import test from "@playwright/test";


test("svg test", async({page})=>{
    await page.goto("https://www.flipkart.com/");
    await page.getByRole("textbox", {name:"Search for Products, Brands and More"}).fill("iphone 14");
    let searchButton = page.getByRole("button", {name:"Search for Products, Brands and More"}).locator("//*[local-name()='svg']").first();
    let box = await searchButton.boundingBox();
    let centerX = box!.x+box!.width/2;
    let centerY = box!.y+box!.height/2;
    await page.mouse.move(centerX,centerY);

})