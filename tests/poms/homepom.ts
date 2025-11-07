import { Locator, Page } from "@playwright/test";

export class HomePOM {

    //Fields
    page: Page

    //Locators
    loginLink: Locator

    //Sets up fields when an object is created from this class
    constructor(page: Page){
        this.page = page;
        this.loginLink = page.getByRole('link', {name:'Login'})
    };

    //Service methods
    async goLogin(){await this.loginLink.click()};
} 
