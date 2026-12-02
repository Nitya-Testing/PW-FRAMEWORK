import test from "@playwright/test";


test('sudo class test', async({page})=>{
    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register");
    let content = await page.evaluate(()=>{
        const label = document.querySelector('label[for="input-firstname"]');
        return window.getComputedStyle(label!, '::before').getPropertyValue('Content');
    })
    console.log('Content of the pseudo element is ->>>', content);
})