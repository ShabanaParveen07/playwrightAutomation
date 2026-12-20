import{test,expect} from "@playwright/test"

test.describe('Javascript alert',()=>{

    test.beforeEach(async({page})=>{
        await page.goto('https://the-internet.herokuapp.com/javascript_alerts')
    })
    // Test case 1 : JS Alert with accept
    test('Handle Javascript Alert',async({page})=>{

        page.once('dialog',async(dialog)=>{
            await dialog.accept()
        })
        await page.getByRole('button',{name:'Click for JS Alert'}).click();
        await expect(page.locator('#result')).toHaveText('You successfully clicked an alert')
    })
    // Test case 2 : JS Alert with accept and dismiss
    test('Handle JS confirm and dismiss',async({page})=>{
        page.once('dialog',async(dialog)=>{
            dialog.accept()
        })
        await page.getByRole('button',{name:'Click for JS Confirm'}).click()
        await expect(page.locator('#result')).toHaveText('You clicked: Ok')
    })
    // Test case 3 : Js Alert with accept with text
    test('Handle JS alert by entering text and accept',async({page})=>{
        page.once('dialog',async(dialog)=>{
            await dialog.accept('Hello playwright')
        })
        await page.getByRole('button',{name:'Click for JS Prompt'}).click()
        await expect(page.locator('#result')).toHaveText('You entered: Hello playwright')
    })
})
    
    