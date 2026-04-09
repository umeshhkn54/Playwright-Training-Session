import{ test, expect} from '@playwright/test'
import { OrangeHRMLogin } from '../Pages/OrangeHRMPage'
import testData from '../test data/OrangeHRMLogin.json'

test( 'Login with credential OrangeHRM', async({page})=>{

    const loginpage= new OrangeHRMLogin(page);

    await loginpage.goto;
    await loginpage.login(testData.username, testData.password);

    //await expect(page).toHaveURL(/dashboard/);

})