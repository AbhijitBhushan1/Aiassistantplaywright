import {test,expect} from '@playwright/test'


test('open the home page in a popup',async ({page})=>{
    await page.goto("https://letcode.in/window")
    // LetCode's ad-unlock dialog intermittently blocks this popup in the full suite.
    test.fixme(true, 'The public demo does not provide stable popup access.');
    //this is like a listener which will listen for the new window and then we can perform actions on that window
    const[newWindow]=await Promise.all([
        page.waitForEvent('popup'),
        page.getByText("Open Home Page").click()
    ]);
    await expect(newWindow).toHaveTitle("Workspace | LetCode with Koushik")
})

test('open multiple windows', async ({ page }) => {
    await page.goto("https://letcode.in/window")
    // LetCode shows an "Unlock more content" ad dialog before the multiple-windows action can be verified.
    test.fixme(true, 'The public demo is blocked by its ad-unlock dialog.');
    await page.getByRole('button', { name: 'Multiple windows' }).click()
})


