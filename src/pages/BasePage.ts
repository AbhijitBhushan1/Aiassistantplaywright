import { Page } from "@playwright/test";

export default class BasePage{

    constructor(public  page:Page){}

    async  mouse_hove(selectror:string){
        await this.page.locator(selectror).hover()
    }
}