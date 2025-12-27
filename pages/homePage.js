export class homePage {

    constructor(page) {

        this.page = page;
       // this.loginlink = page.locator("https://www.demoblaze.com/index.html");

        this.homePageURL = 'https://www.demoblaze.com/index.html';

        this.usernameInput = page.locator('#loginusername');
        this.userpasswordInput =page.locator('#loginpassword');
        //this.loginButton = 'Log in'
        this.loginButton = '.btn btn-primary'

    }


    async gotoLoginPage() {
        await this.page.gotoLoginPage();
        }

    async login(username, password) {

        await this.usernameInput.fill(username)
        await this.userpasswordInput.fill(password);
        await this.loginButton.click();

    }


} 

    