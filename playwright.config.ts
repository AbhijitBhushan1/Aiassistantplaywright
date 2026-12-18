import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv'
import path from 'path'
const envName = process.env.TEST_ENV || 'qa';
const envPath = path.resolve(__dirname, 'src/config', `${envName}.env`);
// Debug logs
const result = dotenv.config({ path: envPath });
if (result.error) {
  console.error('❌ Error loading .env file:', result.error);
}


export default defineConfig({
//testMatch:["tests/register.test.ts"],
 testDir: './tests',
 fullyParallel:true,
 workers:2,
 use:{
  headless:process.env.CI === 'true',
  screenshot:"on",
  video:"on",
  launchOptions:{
    slowMo:1000,
  },
  baseURL:process.env.BASE_URL,
 },
 retries:2,
reporter: process.env.CI || process.env.SHARD ? 'blob' : [['allure-playwright']],

projects:[
 {
   name: 'chromium',
 },
]

}

);
