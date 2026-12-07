import test, { BrowserContext, Locator, Page } from "@playwright/test";

test.describe.parallel(
  "Multiple Window Testing",
  {
    annotation: {
      type: "issue",
      description: "https://github.com/microsoft/playwright/issues/23180",
    },
  },
  () => {
    test("two Window Handle Test", async ({ browser }) => {
      let context: BrowserContext = await browser.newContext();
      let page: Page = await context.newPage();

      await page.goto("https://orangehrm.com/contact-sales");

      let [childWindow] = await Promise.all([
        context.waitForEvent("page"),
        page.getByRole("link", { name: "About Us" }).click(),
      ]);

      console.log(`No. of pages opened is ${context.pages().length}`);

      await childWindow.bringToFront();

      let childWindowTitle = await childWindow.title();
      console.log(`Child Window Title is ->> ${childWindowTitle}`);

      childWindow.close();

      await page.bringToFront();

      let mainPageTitle = await page.title();
      console.log(`Main Page Title is ->> ${mainPageTitle}`);
    });

    test("Multiple Windows Test", async ({ browser }) => {
      let context = await browser.newContext();
      let page = await context.newPage();

      await page.goto("https://orangehrm.com/contact-sales");

      let allLinks = [
        page.getByRole("link", { name: "About Us" }),
        page.getByRole("link", { name: "Contact Us" }),
        page.getByRole("link", { name: "Management Team" }),
      ];

      let allChildWindows: Page[] = [];

      for (let eachLink of allLinks) {
        let [childwindow] = await Promise.all([
          context.waitForEvent("page"),
          await eachLink.click(),
        ]);

        allChildWindows.push(childwindow);
      }

      console.log(
        `Total Number of Windows Opened ->>> ${context.pages().length}`,
      );

      for (let eachchildwindow of allChildWindows) {
        await eachchildwindow.bringToFront();
        let title = await eachchildwindow.title();
        console.log(`Child window title is ---->>> ${title}`);

        await eachchildwindow.close();
      }

      await page.bringToFront();
      let mainPageTitle = await page.title();
      console.log(`Main Page title is --->> ${mainPageTitle}`);
      await page.close();
    });

    test("Switch to Child Window By Its Title and Extract Text", async ({
      browser,
    }) => {
      let context = await browser.newContext();
      let page = await context.newPage();

      let allLinks = [
        page.getByRole("link", { name: "About Us" }),
        page.getByRole("link", { name: "Contact Us" }),
        page.getByRole("link", { name: "Management Team" }),
      ];

      let targetPage: Page | undefined;

      await page.goto("https://orangehrm.com/contact-sales");

      for (let eachLink of allLinks) {
        let [childwindow] = await Promise.all([
          context.waitForEvent("page"),
          eachLink.click(),
        ]);

        await childwindow.waitForLoadState();
      }
      let allPages: Page[] = context.pages();
      console.log(`Total number os pages opened is ${context.pages().length}`);

      for (let eachPage of allPages) {
        if (
          (await eachPage.title()) ===
          "About OrangeHRM | HR Solutions | OrangeHRM"
        ) {
          targetPage = eachPage;
          await eachPage.bringToFront();
          break;
        }
      }

      if (targetPage) {
        let text = await targetPage
          .getByRole("heading", { level: 1 })
          .innerText();
        console.log(`Text from target page is ->> ${text}`);
      }
    });

    test("multiple window test Practice", async ({ browser }) => {
      let context = await browser.newContext();
      let page = await context.newPage();
      await page.goto("https://orangehrm.com/contact-sales");

      let allChildWindows: Page[] = [];

      let allLinks: Locator[] = [
        page.getByRole("link", { name: "About Us" }),
        page.getByRole("link", { name: "Contact Us" }),
        page.getByRole("link", { name: "Management Team" }),
      ];

      for (let eachLink of allLinks) {
        let [childwindow] = await Promise.all([
          context.waitForEvent("page"),
          eachLink.click(),
        ]);

        allChildWindows.push(childwindow);
      }

      for (let eachChildWindow of allChildWindows) {
        await eachChildWindow.bringToFront();
        let childWindowTitle = await eachChildWindow.title();
        console.log(childWindowTitle);
        await eachChildWindow.close();
      }

      await page.bringToFront();
      let parentWindowTitle = await page.title();
      console.log(parentWindowTitle);
      await page.close();
    });
  },
);
