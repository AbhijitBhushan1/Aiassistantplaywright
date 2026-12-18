import {test,expect} from '@playwright/test'

test('download progress bar',async ({page})=>{
    await page.goto("https://www.testmuai.com/selenium-playground/bootstrap-download-progress-demo/")
    await page.locator("//button[contains(text(),'Download')]").click()
    const percentageText=page.locator("//p[@class='counter']")
    await expect(percentageText).toContainText("100%",{timeout:2000})
    await expect(page.locator("//p[contains(@class,'success')]")).toBeVisible()
    await expect(page.locator("//p[contains(@class,'success')]")).toHaveText("Download completed!")

})
