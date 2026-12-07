import test, { expect, Locator } from "@playwright/test";


test("Click the user checkbox if aviliable Test" , async({page})=>{
    await page.goto("https://naveenautomationlabs.com/opencart/ui/webtable-pagination.html");

    let pageCounter = 0;
    let userName = "Nitya"
    let email = "nityaranjan190592@gmail.com";
    let company = "Sapiens"
    let city = "Bhubaneswar"


    await page.getByRole('textbox', { name: 'Username' }).fill(userName);
    await page.getByRole('textbox', { name: 'Email' }).fill(email);
    await page.getByRole('textbox', { name: 'Company' }).fill(company);
    await page.getByRole('textbox', { name: 'City' }).fill(city);
    await page.getByRole('button', { name: '+ Add Row' }).click();
    await page.getByRole('button', { name: '1', exact: true }).click();



    while(true){
        let isUserAviliable = await page.getByRole('cell', {name:"Aman"}).first().isVisible();

        if(isUserAviliable){
            await page.locator("tbody#tableBody tr").filter({hasText:"Aman"}).first().locator("input[type='checkbox']").click();
            break;
        }else{
            let nextButton = page.getByRole('button', { name: '›' });
             let disabled = await nextButton.isDisabled();

            if(disabled){
                console.log('Pagination is over and user is not found!!');
                break;
            }
            await page.getByRole('button', { name: '›' }).click();
            pageCounter++;
            await page.waitForTimeout(2000);


           
            
        }
    }
    console.log(`Pagination till reach -->> ${pageCounter}`)
    expect(pageCounter).toBe(10);
})


test("Select multiple values if there test", async({page})=>{
    await page.goto("https://naveenautomationlabs.com/opencart/ui/webtable-pagination.html");

    while(true){
        let userName = "john_doe"
        let nameCheckboxs:Locator[] = await page.locator("tbody#tableBody tr").filter({hasText:`${userName}`}).locator("input[type='checkbox']").all();
        if(nameCheckboxs.length > 0){
            for(let eachNameCheckbox of nameCheckboxs){
                await eachNameCheckbox.check();
            }
        }

        let nextButton = page.getByRole('button', { name: '›' });
        let isdisabled = await nextButton.isDisabled();

            if(isdisabled){
                console.log('Pagination is over and user is not found!!');
                break;
            }
            await page.waitForTimeout(2000);
            await nextButton.click();

        
    }
})