import test, { expect } from "@playwright/test";


test("File Upload where type file is there Test", async({page})=>{
    await page.goto("https://practice.expandtesting.com/upload");
    await page.getByTestId("file-input").setInputFiles("C://Users//acer//Downloads//Nitya QA Resume.pdf");
    await page.getByTestId("file-submit").click();
    let successMsg = await page.getByRole('heading',{level:1}).innerText();
    expect(successMsg).toBe("File Uploaded!");
})

test("File Upload where type file not there Test", async({page})=>{
    await page.goto("https://naveenautomationlabs.com/opencart/ui/file-upload.html");
    let [filechooser] = await Promise.all([
        page.waitForEvent('filechooser'),
        page.locator('#custom-upload-btn').click()
    ])

    await filechooser.setFiles("C://Users//acer//Downloads//Nitya QA Resume.pdf");
    await filechooser.setFiles([]);
})