const {test,expect} = require('@playwright/test');

test ('Brwoser Playwright Test' , async ({browser}) =>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://www.brightedge.com");
}
);

test ('Page Playwright Tets' , async ({page}) => 
    {
      await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
      console.log(await page.title());
      const userName = page.locator('input#username');
      const passWord = page.locator('input#password');
      const cardTitle = page.locator(".card-body a");
      const loginBtn = page.locator("input#signInBtn");
      await expect.toHaveTitle("LoginPage Practice");
      await page.locator('input#username').fill('rahulshetty');
      await page.locator('input#password').fill('Learning');
      await page.locator('input#signInBtn').click();
      console.log (await page.locator("[style='display: block;']").textContent());
      await expect(page.locator("[style='display: block;']")).toHaveText('Incorrect username/password.');
      await userName.fill('rahulshettyacademy');
      await passWord.fill('Learning@830$3mK2');
      await loginBtn.click();
      console.log (await cardTitle.first().textContent());
      console.log(await cardTitle.nth(1).textContent());
      const allTitle = await cardTitle.allTextContents();
      console.log(allTitle);

    }
) 

test ('UI Controls Test Cases' , async ({page}) => {

    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    console.log(await page.title());
    const userName = page.locator('input#username');
    const passWord = page.locator('input#password');
    const dropDown = page.locator("[data-style = 'btn-info']");
    const radioButton = page.locator('.radiotextsty');
    const cardTitle = page.locator(".card-body a");
    const loginBtn = page.locator("input#signInBtn");
    const popupScs = page.locator('#okayBtn');
    const documentLink = page.locator('.blinkingText').first();
    await userName.fill('rahulshettyacademy');
    await passWord.fill('Learning@830$3mK2');
    await dropDown.selectOption("consult"); // this method will select the value which you will pass from the dropdown
    await radioButton.last().click(); // as we have only two  radio button so first() and last() will work to selct the option we can used nth() if we have multiple buttons
    await popupScs.click();
    await page.locator('#terms').click();
    await page.locator('#terms').uncheck(); // this will uncheck the checkbox
    //await page.pause(); //Execution will pause and you will see result
    await expect (page.locator('.radiotextsty').last()).toBeChecked(); //assertion to check whether Radio Button is checked or not
    //await expect (page.locator('#terms')).toBeChecked(); // assertion to check whether checkbox is selected or not
    const isChecked = await page.locator('#terms').isChecked();
    await expect(isChecked).toBeFalsy();
    await expect(documentLink).toHaveAttribute("class","blinkingText");
    await loginBtn.click();
});

test.only ('Child Handling Windows Test Case', async ({browser}) =>
    {   
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const documentLink = page.locator('.blinkingText').first();
    await documentLink.click();
    const [newPage] = await Promise.all([
        context.waitForEvent('page'), //first page will open
        documentLink.click(), // link is opened as both are happening in same time we are using Promise.all() to open page 
    ]); //promise all will make sure both actions are done and completed means new link is opened in new page
    const text = await newPage.locator('.red').textContent(); // this will fetch text from new opened page
    const arrayText = text.split("@");
    const domain = arrayText[1].split(" ")[0];//to fetch specific text from the text found on the web page
    console.log(domain);
    //await page.pause();
    await page.locator('#username').fill(domain);
    console.log (await page.locator('#username').inputValue()); // when we want to grab text from textbox when we have entered that value while running the program
} 
);