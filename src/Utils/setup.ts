//ths setup file is basically if u want to executr the tests with one login and 
//share among different workers

//ptoblem
//1.if one of the worker logsout it will end the seeion and other test may gets affected
//2. there could be data collison


import { test as setup, expect } from '@playwright/test';
import path from 'path';
import fs from 'fs'

const authDir = path.join(__dirname, 'authstaetstore');
const authFile = path.join(authDir, `auth.json`);
setup('authenticate via API', async ({ request }) => {
  // 1. .env se username/password lekar login API call karein

  const response = await request.post('https://example.com', {
    data: {
      username: process.env.APP_USERNAME,
      password: process.env.APP_PASSWORD,
    },
  });

  if(!fs.existsSync(authDir)){
    fs.mkdirSync(authDir,{recursive:true})
  }

  // 2. Verify karein ki login pass hua (status 200-299)
  expect(response.ok()).toBeTruthy();

  // 3. Session cookies ko auth.json mein save karein
  await request.storageState({ path: authFile });
});