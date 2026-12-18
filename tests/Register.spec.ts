import {test , expect ,chromium} from '@playwright/test'

test.describe('Alert test',()=>{
    test('alert',async ({page})=>{
        page.on('dialog',async(alert)=>{
        const popupText = alert.message();
        console.log('The box says:', popupText);
        await alert.accept()
        

        })
        await page.goto('https://www.testmuai.com/selenium-playground/javascript-alert-box-demo/')
        await page.locator("//p[contains(text(), 'Confirm box')]//button[contains(text(), 'Click Me')]").click()
    
    })
})