import {test, expect} from "@playwright/test";

test ("Calendar Test Cases" , async({page,browser}) =>{
    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");
    const year  = "2026";
    const month =  "5";
    const day = "2";
    const [expected_date] = [month,day,year];
    await page.locator('.react-date-picker__inputGroup').click();
    await page.locator('.react-calendar__navigation__label__labelText.react-calendar__navigation__label__labelText--from').click();
    await page.locator('.react-calendar__navigation__label__labelText.react-calendar__navigation__label__labelText--from').click();
    await page.getByRole('button',{name: year}).click();
    await page.getByRole('button').nth(month-1).click();
    await page.getByRole('button' , {name:day}).click();
    const input_date = await page.locator('.react-date-picker__inputGroup input');
    for (let i = 0 ; i<expected_date.length; ++i){
        const value = await input_date.nth(i).inputValue();
        expect(value).toEqual(expected_date[i]);
    }



})

test("Calendar validations",async({page})=>
{
 
    const monthNumber = "6";
    const date = "15";
    const year = "2027";
    const expectedList = [monthNumber,date,year];
    
    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");
    await page.locator(".react-date-picker__inputGroup").click();
    await page.locator(".react-calendar__navigation__label").click();
    await page.locator(".react-calendar__navigation__label").click();
    await page.getByText(year).click();
    await page.locator(".react-calendar__year-view__months__month").nth(Number(monthNumber)-1).click();
    await page.locator("//abbr[text()='"+date+"']").click();
 
    const inputs =  page.locator('.react-date-picker__inputGroup__input')
 
    for(let i =0; i<expectedList.length;i++)
    {
        const value = await inputs.nth(i).inputValue();
        expect(value).toEqual(expectedList[i]);
 
    }
}
)