import {test} from '@playwright/test'
import RegisterPage from '../src/pages/registration'
import LoginPage from '../src/pages/loginPage'
import data from '../src/test_data/register_user.json'
import {register_data_generator} from '../src/Utils/fake_data_createor'


test('register the user ',async ({page})=>{
    const registerpage=new RegisterPage(page);
    const user =   register_data_generator()
    await registerpage.navigate()
    await registerpage.hover_to_myAccount();
    await registerpage.click_register()
    await registerpage.firstname(user.firstName)
    await registerpage.lastName(user.lname)
    await registerpage.email(user.email)
    await registerpage.password(user.password)
    await registerpage.subscribe()
    await registerpage.policyCheck()
    await registerpage.continueButton()
})