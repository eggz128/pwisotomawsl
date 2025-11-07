import { Locator, Page } from "@playwright/test";

export class AuthPOM {

    //Fields
    page: Page

    //Locators
    usernameTextBox: Locator
    passwordTextBox: Locator
    submitBtn: Locator

    //Sets up fields when an object is created from this class
    constructor(page: Page){
        this.page = page;
        this.usernameTextBox = page.locator('#username').filter({visible: true});
        this.passwordTextBox = page.locator('#password');
        this.submitBtn = page.getByRole('link', { name: 'Submit' });

    };

    //Service methods
    async setUsername(username: string){
        await this.usernameTextBox.clear();
        await this.usernameTextBox.pressSequentially(username, { delay: 500});
    }

    async setPassword(password: string){
        await this.passwordTextBox.fill(password)
    };

    async submitForm(){
        await this.submitBtn.click();
    }

    //Higher level service/helper
    async doLogin(username: string, password: string){
        await this.setUsername(username);
        await this.setPassword(password);
        await this.submitForm();
    }
} 
