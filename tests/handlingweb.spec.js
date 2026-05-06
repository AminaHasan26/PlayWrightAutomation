import { test, expect } from "@playwright/test";

test ('hidden elements test' , async({page})=>{
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
    await expect(page.locator('#displayed-text')).toBeVisible();
    await page.locator('#hide-textbox').click();
    await expect(page.locator('#displayed-text')).toBeHidden();

})

test.only('test2 code generated', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
  await expect(page.getByRole('textbox', { name: 'Hide/Show Example' })).toBeVisible();
  await page.getByRole('button', { name: 'Hide' }).click();
  await expect(page.getByRole('textbox', { name: 'Hide/Show Example' })).toBeHidden()
  page.on("dialog", dialog=> dialog.accept());//this will check if there is any dailog pop in the web page we need to click on ok to close that dialog , if we need to select 'close' button then we need to use the 'dialog => dialog.dismiis()'
  await page.locator('#confirmbtn').click();
  await page.locator('#mousehover').hover();
  const newframe = page.frameLocator('#courses-iframe');
  await newframe.getByRole('link', { name: 'NEW All Access plan' }).click();
  const textCheck = await newframe.locator('.text h2').textContent();
  console.log(textCheck.split(" ")[1]); //it will split the text and the print the string which will come on index 1
});