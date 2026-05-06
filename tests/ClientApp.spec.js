const {test,expect} = require('@playwright/test');

test ('FirstAssignmentTest' , async ({page}) => // we don't need any browser context that why used directly page
{
    await page.goto ("https://rahulshettyacademy.com/client/#/auth/login");
    console.log(await page.title());
    await expect.toHaveTitle("Let's Shop")
    const Email = page.locator("input#userEmail");
    const userPass = page.locator("input#userPassword");
    const logBtn = page.locator(".btn.btn-block.login-btn");
    const testCard = page.locator(".card-body b");
    await Email.fill("aminahasan718@gmail.com");
    await userPass.fill("Aminatest@1026");
    await logBtn.click();
    await testCard.first().waitFor(); // This is the another method to synchronixe with to attTextContents() method when waitForLoadState() does not work
    //await page.waitForLoadState ('networkidle'); // this will make sure page is loaded and all content is availble before it fetches conetnts of the page
    //const first_title = await testCard.first().textContent();
    //console.log(first_title);
    await expect(testCard.first()).toHaveText('ADIDAS ORIGINAL');
    const all_title = await testCard.allTextContents();
    console.log(all_title);
 
}
)

test.only ('Add to Cart Product' , async({page}) =>{
    await page.goto ("https://rahulshettyacademy.com/client/#/auth/login");
    console.log(await page.title());
    await expect.toHaveTitle("Let's Shop")
    const Email = page.locator("input#userEmail");
    const userPass = page.locator("input#userPassword");
    const logBtn = page.locator(".btn.btn-block.login-btn");
    const testCard = page.locator(".card-body b");
    await Email.fill("aminahasan718@gmail.com");
    await userPass.fill("Aminatest@1026");
    await logBtn.click();
    const products = page.locator('.card-body'); //it will find all the products on the on the webpage 
    await products .first().waitFor();
    await page.waitForLoadState ('networkidle');
    const productname = 'ZARA COAT 3';// this is the product we need to add in the cart 
    const count = await products.count(); //it will count all the items in the prouducts and then we can put loop on the items to find our item
    for (let i = 0 ; i< count ; ++i){
       if (await products.nth(i).locator("b").textContent()=== productname )
        {
            await products.nth(i).locator("text=Add To Cart") .click();
            break; //it will come ou of the loop as soon as it will find the item and action to add in the cart will happen 
       };

    }
    await page.locator("[routerlink$='/dashboard/cart']").click();
    await page.locator("div.cart").waitFor();
    //const item_in_card = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    //await expect (item_in_card ).toBeTruthy();
    const cartItem = page.locator("h3:has-text('ZARA COAT 3')");
    await expect(cartItem).toBeVisible();
    await page.locator(".btn.btn-primary").last().click();
    await page.locator("  .payment__type.payment__type--cc.active").click();
    await page.locator(".input.txt.text-validated").first().fill('4542 9931 9292 2293');
    await page.locator("input[placeholder='Select Country']").pressSequentially('Ind');
    const dropDown2 = page.locator('.ta-results');
    await dropDown2.waitFor();
    const country = await dropDown2.locator( 'button');
    const countlist = await country.count();
    for (let i = 0 ; i< countlist ; ++i){
        const text = await country.nth(i).textContent();
        if (text.trim()==="India")
        {
           await country.nth(i).click();
           break;
        }


    }
   await expect (page.locator("label[type='text']")).toHaveText('aminahasan718@gmail.com');
   await page.locator('.btnn.action__submit.ng-star-inserted').click();
   await expect (page.locator('.hero-primary')).toHaveText(' Thankyou for the order.');
   const order_id = await page.locator("label[class='ng-star-inserted']").textContent();
   console.log(order_id);
   await page.locator(".btn.btn-custom[routerlink='/dashboard/myorders']").click();
   await page.locator('tbody').waitFor();
   const all_rows = await page.locator(' tbody tr');
   const counts = await all_rows.count();
   for (let i = 0 ; i<counts ; ++i)
    {
    const roworderid = await all_rows.nth(i).locator("th").textContent();
      if (order_id.includes(roworderid))
        {
        await all_rows.nth(i).locator("button").first().click();
        break;
      }

   }

   await expect(page.locator(".email-title")).toHaveText(' order summary ');
   const orderDetails = await page.locator(".col-text.-main").textContent();
   expect(order_id.includes(orderDetails)).toBeTruthy();

}
  
)