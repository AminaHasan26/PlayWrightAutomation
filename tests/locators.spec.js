import {test, expect} from '@playwright/test';
import { text } from 'node:stream/consumers';

test ('Playwright Special Locator', async({page}) =>
    {
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    //await page.getByText('name').fill("Amina Hasan");
     await page.getByPlaceholder("Password").fill("Aminatest@1026");
     //await page.getByText("email").fill('aminahasan718@gmail.com');
      await page.getByLabel("Check me out if you Love IceCreams!").check();
      await page.getByLabel("Student").check();
      await page.getByLabel("Gender").selectOption("Female");
      await page.getByRole('button',{name:'Submit'}).click();
      await page.getByText("Success! The Form has been submitted Successfully!.").isVisible();
      await page.getByRole('link', {name : "Shop"}).click();
      await page.waitForLoadState("networkidle");
      await page.locator('app-card').filter({hasText: "Nokia Edge"}).getByRole("button").click();
      
})