class RegisterPage{

    constructor (page) {

        this.page = page;

        this.page = page.locator('#gender-male');
        this.page = page.locator('#FirstName');
        this.page = page.locator('#LastName');
        this.page = page.locator('#Email');

        this.page = page.locator('#Company');

        
        this.page = page.locator('#Password');
        this.page = page.locator('#ConfirmPassword');


        this.page = page.locator('#register-button');
        
    }
    async gotoRegisterPage() {

        await this.page.gotoRegisterPage();

            }

            async login(username, password){


                await this.usernameInput.fill(username)
                await this.usernameInput.fill(password);

                await this.userpasswoedInpur.fill(password);

                await this.registerbutton.click()
            }   
        
    }
