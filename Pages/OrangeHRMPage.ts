import{ Page, Locator} from '@playwright/test'


export class OrangeHRMLogin{

readonly page : Page;
readonly username : Locator;
readonly password : Locator;
readonly loginBtn : Locator;


constructor(page : Page){
    this.page=page;
    this.username = page.locator('//input[@name="username"]');
    this.password = page.locator('//input[@name="password"]');
    this.loginBtn = page.locator('button[type="submit"]');

}

async goto(){
    this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
}

async login(user: string, pass: string){
   await this.username.fill('Admin');
    await this.password.fill('admin123');
    await this.loginBtn.click();

}

}