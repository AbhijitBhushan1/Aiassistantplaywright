import { test,expect } from '@playwright/test'


//fulfill basically intercepts all the network call and it return the custome response
test('fulfill mocking', async ({ page }) => {
    await page.route('*/**/api/v1/fruits', async route => {
        const json = [
            {
                name: "api", id: 2
            },
            {
                name: "moc", id: 12
            },
            {
                name: "ui", id: 44
            },
        ]
        await route.fulfill({json})
    })
    await page.goto("https://demo.playwright.dev/api-mocking/")
    await expect(page.getByText("api",{ exact: true })).toBeVisible()
    await expect(page.getByText("moc",{ exact: true })).toBeVisible()
    await expect(page.getByText("ui",{ exact: true })).toBeVisible()
})


//fetch lets the call to reach the server and then twik the reponse and push again just to mak the test work accordingly
test('fetch mocking',async({page})=>{
    await page.route('*/**/api/v1/fruits',async route=>{
        const response=await route.fetch()
        const json=await response.json();
        json.push({name:"amrud",id:111})
        await route.fulfill({response,json})
    })
    await page.goto('https://demo.playwright.dev/api-mocking');
    await expect(page.getByText('amrud', { exact: true })).toBeVisible();

})

