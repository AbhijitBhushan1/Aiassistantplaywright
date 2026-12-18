import {test,expect} from '@playwright/test'

test('broken image test',async ({page})=>{
    await page.goto("https://www.testmuai.com/selenium-playground/broken-image/")
    const images= page.locator("//div[@class='learn_right']//img")
    for(const image of await images.all()){
        const src=await image.getAttribute("src")
        const isLoaded=await image.evaluate((imge:HTMLImageElement)=>{
            return imge.complete && imge.naturalWidth>0});

        if(!isLoaded){
            console.log(`Image with src ${src} is broken`)
        }
        else{
            expect(isLoaded, `Broken image: ${src}`).toBe(true);
    }
}})  
