// //this is basically usefull whe user wants to run the tests parallelly
// //helpfull when product support multiple login at same time
// // there is strict user specific api rate limit
// // every worked uses its own .auth.json file


// import { test as base } from '@playwright/test';
// import fs from 'fs';
// import path from 'path'
// import  LoginPage  from '../src/pages/loginpPage'

// export const test = base.extend<{}, { workerStorageState: string }>({
//   storageState: ({ workerStorageState }, use) => use(workerStorageState),

//   workerStorageState: [async ({ browser }, use, workerInfo) => {
//     // Har worker ke liye alag file: auth-0.json, auth-1.json, etc.
//     const authDir = path.join(process.cwd(), 'auth-state');
//     const authFile = path.join(authDir, `auth-${workerInfo.workerIndex}.json`);

//     // 2. Agar .auth folder nahi hai, toh pehle folder banayein
//     if (!fs.existsSync(authDir)) {
//       fs.mkdirSync(authDir, { recursive: true });
//     }

//     if (!fs.existsSync(authFile)) {
//       const context = await browser.newContext();
//       const page = await context.newPage();
//       await page.goto(process.env.BASE_URL!);

//       // 2. Log in using your LoginPage and exact .env variable names (USERNAME / PASSWORD)
//       const loginPage = new LoginPage(page);
//       await loginPage.click_login_button()
//       await loginPage.emailAddress(process.env.USERNAME!)
//       await loginPage.password(process.env.PASSWORD!)
//       await loginPage.login();
//       await page.waitForLoadState('networkidle')
//       // 3. Save storageState and close context
//       await context.storageState({ path: authFile });
//       await context.close();
//     }

//     await use(authFile);
//   }, { scope: 'worker' }],
// });

// export { expect } from '@playwright/test';
