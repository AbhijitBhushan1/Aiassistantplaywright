import { test, expect } from '@playwright/test';



// test('validate dropdown',async({page})=>{
//     await page.goto("https://www.testmuai.com/selenium-playground/jquery-dropdown-search-demo/");
//     await page.locator("//span[@class='select2-selection select2-selection--single']").nth(0).click()
//     await page.locator("//span[contains(@class, 'select2-search--dropdown')]//input[@class='select2-search__field']").fill('India')
//     await page.locator("id=select2-country-results").click()
//     await expect(page.locator("//span[@class='select2-selection select2-selection--single']").nth(0)).toHaveText("India")

// })

// //to check in the placeholder check with hasText    
// test('multivalue ',async({page})=>{
//     await page.goto("https://www.testmuai.com/selenium-playground/jquery-dropdown-search-demo/")
//     const stateInput = page.locator("ul.select2-selection__rendered input.select2-search__field")
//     const states=["Alaska","Alabama"]
//     for (const state of states){
//     await stateInput.fill(state)
//     await page.locator("//li[contains(@class,'select2-results__option--highlighted')]").click()
//     await expect(page.locator("//li[@class='select2-selection__choice']",{hasText:state})).toBeVisible()
//     }

// })

test('using select option',async({page})=>{
    await page.goto("https://www.testmuai.com/selenium-playground/jquery-dropdown-search-demo/")
    const countrySelect = page.locator("//select[@id='country']")
    await countrySelect.selectOption({label:"India"})
    await expect(countrySelect).toHaveValue("India")
})


