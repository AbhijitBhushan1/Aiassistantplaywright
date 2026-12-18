import { expect, test } from '@playwright/test'
const url="https://ecommerce-playground.lambdatest.io/"
test('login',async ({page})=>{
    await page.goto(url)
    await expect(page).toHaveTitle('Your Store')
    await expect(page.getByRole('link', { name: /My account/ })).toBeVisible()
})