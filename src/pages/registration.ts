
import {Page} from '@playwright/test'
import BasePage from './BasePage'

export default class RegisterPage extends BasePage{
    constructor(public page:Page){
        super(page)
    }

    async navigate(){
        await this.page.goto('',{waitUntil:'networkidle'})
    }
    async hover_to_myAccount(){
        await this.mouse_hove("//a[normalize-space()='My account']")
    }
    async click_register(){
        await this.page.getByRole('link', { name: 'Register' }).click();
    }
    async firstname(firstname:string){
        await this.page.getByPlaceholder("First Name").fill(firstname)
    }
    async lastName(lastName:string){
        await this.page.getByPlaceholder("Last Name").fill(lastName)
    }
    async email(email:string)
    {
        await this.page.getByPlaceholder("E-Mail").fill(email)
    }
    async password(password:string){
        await this.page.getByPlaceholder("Password").fill(password)
    }
    async subscribe(){
        await this.page.locator("//*[@id='input-newsletter']").check()
    }
    async policyCheck(){
        await this.page.locator("//input[@name='agree']").check()
    }
    async continueButton(){
        await this.page.locator("//button[text()='Continue']").click()
    }

}

