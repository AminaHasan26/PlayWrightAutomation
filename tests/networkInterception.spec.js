const { test, expect, request } = require('@playwright/test');
const { APIUtils } = require('./Utils/APIUtils');  // ✅ same level;

const loginPayLoad = { userEmail: "aminahasan718@gmail.com", userPassword: "Aminatest@1026" };
const orderPayLoad = { orders: [{ country: "India", productOrderedId: "69f86607f86ba51a659fde3d" }] };
const fakePayLoadOrders = { data: [], message: "No Orders" };

let response;

test.beforeAll(async () => {
  const apiContext = await request.newContext();
  const apiUtils = new APIUtils(apiContext, loginPayLoad);
  response = await apiUtils.createOrder(orderPayLoad);
});

test('@SP Place the order', async ({ page }) => {
  page.addInitScript(value => {
    window.localStorage.setItem('token', value);
  }, response.token);

  await page.goto("https://rahulshettyacademy.com/client");

  await page.route(
    "https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
    async route => {
      const apiResponse = await page.request.fetch(route.request()); // ✅ renamed
      const body = JSON.stringify(fakePayLoadOrders);
      await route.fulfill({ response: apiResponse, body }); // ✅ awaited
    }
  );

  const responsePromise = page.waitForResponse(  // ✅ registered before click
    "https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*"
  );
  await page.locator("button[routerlink*='myorders']").click();
  await responsePromise;

  console.log(await page.locator(".mt-4").textContent());
});