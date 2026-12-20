import{test,expect} from "@playwright/test"
import fs from 'fs';

const cookieFile = './storage-data/cookies.data.json'
const appURL = 'https://sdetqa.vercel.app/login_app'

test("Login and save cookies",async({browser})=>{
    const context = await browser.newContext()
    const page = await context.newPage()
    await page.goto(appURL)

    //Login
    await page.getByRole('textbox',{name:'username'}).fill('admin')
    await page.getByRole('textbox',{name:'Password'}).fill('admin123')

    await page.getByLabel(' 🍪 Cookie').check()
    await page.getByRole('button',{name:'Login'}).click();
    await expect(page.getByText('Dashboard Welcome',{exact:true})).toBeVisible();

    const cookies = await context.cookies()
    {
        name:"xyz"
        expiry: 34-343-43
    }
    fs.writeFileSync(cookieFile,JSON.stringify(cookies,null,2))
    console.log('Cookies saves successfully')
    await page.waitForTimeout(5000)
})
test("Login using saved cookies",async({browser})=>{
    const context = await browser.newContext()
    const  savedCookies =JSON.parse(fs.readFileSync(cookieFile,'utf8'))
    context.addCookies(savedCookies)
    const page = await context.newPage()
    await page.goto(appURL)
    await expect(page.getByText('Dashboard Welcome',{exact:true})).toBeVisible()
    await page.waitForTimeout(5000)
})
