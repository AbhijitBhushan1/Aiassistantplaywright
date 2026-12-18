import {test,expect} from '@playwright/test'

test('slider',async({page})=>{
    await page.goto("https://www.testmuai.com/selenium-playground/drag-drop-range-sliders-demo/")
    const slider= page.locator("//*[@id='slider1']//input[contains(@class, 'sp__range')]")
    await expect(slider).toHaveValue('5')
    const box =await slider.boundingBox()
    if (box){
        const y = box.y + box.height / 2; // Y को बीच में स्थिर रखें
        const targetX = box.x + box.width * 0.7; // सिर्फ X-axis की दूरी बदलें (70% आगे)

        await page.mouse.click(targetX,y)
    }
    await expect(slider).not.toHaveValue('5')
})


test('using focus',async({page})=>{
    await page.goto("https://www.testmuai.com/selenium-playground/drag-drop-range-sliders-demo/")
    const slider= page.locator("//*[@id='slider1']//input[contains(@class, 'sp__range')]")
    const range=page.locator("//*[@id='range']")
    await slider.focus()
    while((await range.textContent())?.trim()!=='15')
    {
    await slider.press('ArrowRight');
    }
    await expect(slider).toHaveValue('15')

})

test('using fill',async({page})=>
{
    await page.goto("https://www.testmuai.com/selenium-playground/drag-drop-range-sliders-demo/")
    const slider= page.locator("//*[@id='slider1']//input[contains(@class, 'sp__range')]")
    await slider.fill('70')
    await expect(slider).toHaveValue('70')

})