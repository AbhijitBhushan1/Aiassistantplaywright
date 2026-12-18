import {test,expect }from '@playwright/test'
test('frame test',async ({page})=>{
    //to find the frames in the page
    const frameCount=page.frames().length
    console.log(`Total frames in the page: ${frameCount}`)
    await page.goto("https://letcode.in/frame")
    //to creta the frame locator
    const frame=page.frameLocator("//iframe[@id='firstFr']")
    await frame.locator("//input[@name='fname']").fill("Abhijit")
    await frame.locator("//input[@name='lname']").fill("Bhushan")
    //frame to inner frame using the frame locator
    const emailFrame = frame.frameLocator("//iframe[@src='/innerframe']")
    await emailFrame.locator("//input[@name='email']").fill("abhijit@example.com")
    //validation by getText since it lies in the same frame
    await expect(frame.getByText("abhijit")).toBeVisible()})