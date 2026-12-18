import {test, expect} from '@playwright/test'
test('dual list demo', async ({ page }) => {
    await page.goto("https://www.testmuai.com/selenium-playground/bootstrap-dual-list-box-demo/" )   
    const Left_items = page.locator("//*[@class='well text-right']//ul[contains(@class, 'list-group')]/li");
    const Right_items = page.locator("//ul[contains(@class, 'list-group')]").nth(1).locator("li");
    
    const first_name = Left_items.nth(0);
    const second_name = Left_items.nth(2);
    
    const name1 = await first_name.innerText();
    const name2 = await second_name.innerText();
    
    await first_name.click();
    await second_name.click();
    
    // ✅ Error log ke hisaab se exact class 'button.move-right'
    await page.locator("button.move-right").click();

    // Verify karein ki dono items Right list mein aa gaye hain
    await expect(Right_items.filter({ hasText: name1 })).toBeVisible();
    await expect(Right_items.filter({ hasText: name2 })).toBeVisible();
    await expect(Left_items).toHaveCount(1);
    await expect(Right_items).toHaveCount(5);
});

