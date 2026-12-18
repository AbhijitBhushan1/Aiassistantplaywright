import {test,expect} from '@playwright/test'


test.describe('testing rea snapshot',()=>{
 test('Verify image src changes on sliding', async ({ page }) => {
    await page.goto('https://ecommerce-playground.lambdatest.io/');

    // ⚠️ Yahan .active class add ki hai
    // Dhyan rahe: Inspect karke dekho class name '.active' hai ya '.swiper-slide-active'
    const activeImage = page.locator('.carousel-inner .active img').first();
    
    // Pehli image ka src nikaalo
    const firstImageSrc = await activeImage.getAttribute('src');
    console.log('First Image:', firstImageSrc);

    // Carousel ko hover karo taaki wo pause ho jaye
    await page.locator('.carousel-inner').hover();
    
    // Next arrow par click karo (Inspect karke sahi class daalna)
    await page.locator('.carousel-control-next').click();

    // Wait karo thoda (taaki slide transition complete ho jaye)
    await page.waitForTimeout(1500);

    // Ab dobara active image ka src nikaalo
    const secondImageSrc = await activeImage.getAttribute('src');
    console.log('Second Image:', secondImageSrc);

    // Ab ye pass hoga kyunki active image change ho gayi hai
    expect(firstImageSrc).not.toBe(secondImageSrc);
});
})
