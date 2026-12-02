import test, { Frame, Locator } from "@playwright/test";


test("Frames Test", async ({page})=>{
    await page.goto("https://www.londonfreelance.org/courses/frames/index.html");

   let allFramesFromPage:Frame[] =  page.frames();
   console.log(allFramesFromPage.length)

   for(let eachFrame of allFramesFromPage){
    let name = eachFrame.name();
    let url = eachFrame.url();

    console.log(name , ": ", url);
   }

})