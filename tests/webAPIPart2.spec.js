import {test,expect,request} from '@playwright/test' ;

test ('login via API and use Token', async ({browser})=>{
    
    //step 1 - Create API context
     const apiContext = await request.newContext();

    //Step 2- Login API Call

    const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login" , {
        data : {
            userEmail: "aminahasan718@gmail.com",
            userPassword: "Aminatest@1026"

        }
    });

    const loginData = await loginResponse.json();
    const token = loginData.token;

    //Step - 3 Create browser context with token 

    const context = await browser.newContext({
        extraHTTPHeaders:{
            Authorization : 'Bearer ${token}'
        }
    });

    const page = await context.newPage();

    // Step 4: Open app as logged-in user
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await expect(page).toHaveURL(/dashboard/);

})