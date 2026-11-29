import test, { expect, Locator } from "@playwright/test";

test("input value test", async({page})=>{
    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/login");
    await page.getByRole('textbox',{name:"E-Mail Address"}).fill("nityaranjan190592@gmail.com");
    let email = await page.getByRole('textbox',{name:"E-Mail Address"}).inputValue();
    expect(email).toBe("nityaranjan190592@gmail.com");
})

test("print all links text an href" , async({page})=>{
    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/login");
    let allLinks:Locator[] = await page.locator('a').all();

    for(let each of allLinks){
        let eachLinkText = await each.innerText();
        let eachHref = await each.getAttribute('href');

        console.log(eachLinkText +" : "+ eachHref);
    }
})

test("Print the links and if one text matches then break the loop" , async({page})=>{
    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register");
    let allLinks:Locator[] = await page.locator("div[class='list-group'] a").all();

    for(let eachLink of allLinks){
        await eachLink.highlight();
        let linkText: string = await eachLink.innerText();
        console.log(linkText);
        await page.waitForTimeout(2000);

        if(linkText === "Forgotten Password"){
            await eachLink.click();
            break;
        }
    }
})

test("Multi Select Dropdown", async({page})=>{
    await page.goto("https://selenium08.blogspot.com/2019/11/dropdown.html");
    await page.locator("[name='Month']").selectOption(['January','May']);
})

test("Fill Form", async({page})=>{
    await page.goto("https://www.magupdate.co.uk/magazine-subscription/phrr");
    await page.getByRole("radio").first().click();

    await page.getByRole("textbox",{name:"Title",exact:true}).fill("Mr");
    await page.getByRole("textbox",{name:"Initials", exact:true}).fill("Sri");
    await page.getByRole("textbox",{name:"Forename", exact:true}).fill("Nitya");
    await page.getByRole("textbox",{name:"Surname", exact:true}).fill("Ranjan");
    await page.getByRole("textbox",{name:"Internal Routing Code", exact:true}).fill("45367");
    await page.getByRole("textbox",{name:"Direct Email ", exact:true}).fill("nitya@gmail.com");
    await page.getByRole("textbox",{name:"Direct Telephone"}).fill("4345632333");
    await page.getByRole("textbox",{name:"Job Title",exact:true}).fill("QA Automation");
    await page.getByRole("textbox",{name:"Company Name",exact:true}).fill("Sapiens");
    await page.getByRole("textbox",{name:"Address Line 1",exact:true}).fill("Bengaluru")

    await page.locator('#Contact_CountryCode').selectOption({label:"American Samoa"});
    await page.pause();
})