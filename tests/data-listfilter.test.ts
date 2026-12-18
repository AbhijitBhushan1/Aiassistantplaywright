import {test, expect} from '@playwright/test'


test('data filter test',async({page})=>{
    await page.goto("https://www.testmuai.com/selenium-playground/data-list-filter-demo/")
    const seached_text="Tester"
    const field= page.getByPlaceholder("Search Attendees...")
    await field.pressSequentially(seached_text,{delay:200})
    await page.waitForTimeout(5000)
    const visible=page.locator(".searchable-container .items:visible")
    for (const card of await visible.all()){
        const company=await card.locator("h5").innerText()
        const company_name=await card.locator("h4").innerText()
        const company_title=await card.locator("p").innerText()
        const searched_title= company_title.split(":")[1].trim()
        await expect(searched_title).toBe(seached_text)
    }
    await field.hover()
    const box = await field.boundingBox();
    if (box) {
        await page.mouse.click(box.x + box.width - 15, box.y + box.height / 2);
    }
    
    await page.waitForTimeout(3000)
    await expect(field).toHaveValue("");



})