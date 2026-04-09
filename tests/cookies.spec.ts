import {test} from '@playwright/test'

test('loactos', async({context})=>{

const cookies =await context.cookies();

await context.clearCookies();
//await context.addCookies([{name:'', value:''}]);
    


})