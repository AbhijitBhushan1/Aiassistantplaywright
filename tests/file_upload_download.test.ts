import {test,expect} from '@playwright/test'

const testImageBuffer = Buffer.from(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/nK8AAAAASUVORK5CYII=',
    'base64'
)

test('Download file',async({page})=>{
    test.setTimeout(60_000)
    await page.goto("https://www.testmuai.com/selenium-playground/generate-file-to-download-demo/")
    await page.locator("//textarea[@id='textbox']").pressSequentially("i love coding",{timeout:1000})
    await page.click("//button[@id='create']")
    const [downloads]=await Promise.all([
        page.waitForEvent("download"),
        page.click("//a[@id='link-to-download']")
    ])

    const fileName = downloads.suggestedFilename();
    await downloads.saveAs(fileName)
    const path=await downloads.path()
   
})

test('upload file',async({page})=>{
    await page.goto("https://blueimp.github.io/jQuery-File-Upload/")
    await page.locator("//input[@type='file']").setInputFiles([
        {name:"test1.png",mimeType:"image/png",buffer:testImageBuffer},
        {name:"test2.png",mimeType:"image/png",buffer:testImageBuffer}
    ])
    await page.locator("//button[@type='submit']").click()
    await expect(page.locator(`//p[@class='name']//a[@title='${"test1.png"}']`)).toBeVisible()
    
})

test('upload file using filechooser',async({page})=>{
    await page.goto("https://blueimp.github.io/jQuery-File-Upload/")
    const [uploadFile]=await Promise.all([
        page.waitForEvent("filechooser"),
        page.locator("//input[@type='file']").click()

    ])
    const image = {name:"test1.png",mimeType:"image/png",buffer:testImageBuffer}
    await uploadFile.setFiles(uploadFile.isMultiple() ? [image] : image)
    await page.locator("//button[@type='submit']").click()
    await expect(page.locator(`//p[@class='name']//a[@title='${"test1.png"}']`)).toBeVisible()
    
}
)