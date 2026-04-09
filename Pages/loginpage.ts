import { Page } from '@playwright/test';

export class LoginPage {

    page: Page;

    constructor(page: Page){
        this.page = page;
    }

    username = '#user-name';
    password = '#password';
    loginBtn = '#login-button';

    async gotoLoginPage(){
        await this.page.goto('https://www.saucedemo.com/');
    }

    async login(user:string, pass:string){
        await this.page.fill(this.username, user);
        await this.page.fill(this.password, pass);
        await this.page.click(this.loginBtn);
    }

}