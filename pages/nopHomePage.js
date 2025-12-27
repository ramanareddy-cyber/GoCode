class nopHomePage{

    constructor (page) {

        this.page = page;
        this.HomePageURL = "https://demo.nopcommerce.com/";

        this.page.toBeVisible = expect(page.locator('New Customer'))
        this.page.toBeVisible = expect(page.locator('button-1 register-button')).click();


        this.usernameInput = page.locator('#Email');
        this.userinputPassword = page.locator('#Password');

        this.userinputCheckbox = page.locator('RememberMe');

         this.text= page.locator('Forgot password?');


        
        

    }

    async gotoHomePage() {

        await this.page.gotoHomePage()
    }

    async login(email, password)

    await this.usernameInput.fill('')




}