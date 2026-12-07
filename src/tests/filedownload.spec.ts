import test, { expect } from "@playwright/test";
import fs from "fs";


test("file download test", async({page})=>{
    await page.goto("https://practice.expandtesting.com/download");
    let [download] = await Promise.all([
        page.waitForEvent('download'),
        page.getByTestId("1796373660996_DNDAgentFile.txt").click()
    ])
    expect(await download.failure()).toBeNull();
    let filePath = './downloads/'+download.suggestedFilename();
    await download.saveAs(filePath);


    //file exists in the downloads folder
    expect(fs.existsSync(filePath)).toBeTruthy();

    //size of file greater than zero
    let fileSize = fs.statSync(filePath).size;
    console.log(`File size: ${fileSize} bytes`);
    expect(fileSize).toBeGreaterThan(0);

})