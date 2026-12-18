# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: register.test.ts >> register the user 
- Location: tests/register.test.ts:8:1

# Error details

```
Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
Call log:
  - navigating to "", waiting until "networkidle"

```

# Test source

```ts
  1  | 
  2  | import {Page} from '@playwright/test'
  3  | import BasePage from './BasePage'
  4  | 
  5  | export default class RegisterPage extends BasePage{
  6  |     constructor(public page:Page){
  7  |         super(page)
  8  |     }
  9  | 
  10 |     async navigate(){
> 11 |         await this.page.goto('',{waitUntil:'networkidle'})
     |                         ^ Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
  12 |     }
  13 |     async hover_to_myAccount(){
  14 |         await this.mouse_hove("//a[normalize-space()='My account']")
  15 |     }
  16 |     async click_register(){
  17 |         await this.page.getByRole('link', { name: 'Register' }).click();
  18 |     }
  19 |     async firstname(firstname:string){
  20 |         await this.page.getByPlaceholder("First Name").fill(firstname)
  21 |     }
  22 |     async lastName(lastName:string){
  23 |         await this.page.getByPlaceholder("Last Name").fill(lastName)
  24 |     }
  25 |     async email(email:string)
  26 |     {
  27 |         await this.page.getByPlaceholder("E-Mail").fill(email)
  28 |     }
  29 |     async password(password:string){
  30 |         await this.page.getByPlaceholder("Password").fill(password)
  31 |     }
  32 |     async subscribe(){
  33 |         await this.page.locator("//*[@id='input-newsletter']").check()
  34 |     }
  35 |     async policyCheck(){
  36 |         await this.page.locator("//input[@name='agree']").check()
  37 |     }
  38 |     async continueButton(){
  39 |         await this.page.locator("//button[text()='Continue']").click()
  40 |     }
  41 | 
  42 | }
  43 | 
  44 | 
```