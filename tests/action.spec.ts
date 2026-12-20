import {test,expect} from "@playwright/test"

const pageUrl = 'https://sdetqa.vercel.app/autoplay.html '

test.describe('Data entry validation',()=>{
    test.beforeEach(async ({page})=>{
        await page.goto(pageUrl);
    });
    // Open the page validation URL
    test('Open the URL',async({page})=>{
        await expect(page).toHaveURL('https://sdetqa.vercel.app/autoplay');
        await expect(page.getByText('Autoplay')).toBeVisible();
    })
    // TC-02 Input Fields Validation
    test(' Input Fields Validation',async({page})=>{
        const nameField = page.getByLabel('Full name');
        await expect(nameField).toBeVisible();
        await expect(nameField).toBeEnabled();
        await expect(nameField).toHaveAttribute("maxlength","15");
        await nameField.fill("John Canedy");
        await expect(nameField).toHaveValue('John Canedy')

        const emailField = page.getByLabel('Email');
        await expect(emailField).toBeVisible();
        await emailField.fill("tester@example.com");
        await expect(emailField).toHaveValue("tester@example.com");

        const PhoneField = page.getByLabel('Phone');
        await expect(PhoneField).toBeVisible();
        PhoneField.fill("+1 234 567 890")
        await expect(PhoneField).toHaveValue("+1 234 567 890");

        const AddressField = page.getByLabel('Address');
        await expect(AddressField).toBeVisible();
        await AddressField.fill("123 Main St, City,Hyd");
        await expect(AddressField).toHaveValue("123 Main St, City,Hyd");
        await page.waitForTimeout(2000);
    });
    // TC-03  Radio Button (Gender) Validation 
    test(' Radio Button (Gender) Validation ',async({page})=>{
        const maleRadio = page.getByLabel('Male',{exact:true});
        const femaleRadio = page.getByLabel('Female',{exact:true});

        // to Check to be visible
        await expect(maleRadio).toBeVisible();
        await expect(femaleRadio).toBeVisible();

        // to select female
        await femaleRadio.check();
        await expect(femaleRadio).toBeChecked();
        await expect(maleRadio).not.toBeChecked();
    });
    // TC-04  Checkbox (Days) Validation 
    test(' Checkbox (Days) Validation ',async({page})=>{
        //const sunCheckbox = page.getByLabel('Sun');
        //await sunCheckbox.check();
        //await expect(dayCheckbox)
        const allDays = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']
        // with using map
         const allCheckboxes=allDays.map((day)=>{
            return page.getByLabel(day)
        })
        /*
        for(const checkbox of allCheckbox){
            await checkbox.check()
            await expect(checkbox).toBeChecked()
        } */
       /*
        // without using map (prefer loop)
        for(const day of allDays){
            const checkbox = page.getByLabel(day);
            await checkbox.check();
            await expect(checkbox).toBeChecked();
        } 
        // uncheck Fri,Sat,Sun
        for(const day of ['Fri','Sat','Sun']){
            const Checkbox = page.getByLabel(day)
            await Checkbox.uncheck()
            await expect(Checkbox).not.toBeChecked()
        }
        // Check all checkbox to checked -> unchecked, unchecked ->Checked
        for(const day of allDays){
            const checkbox=page.getByLabel(day)
            if(await checkbox.isChecked()){
                await checkbox.uncheck()
                await expect(checkbox).not.toBeChecked();
            }
            else{
                await checkbox.check()
                await expect(checkbox).toBeChecked()
            }
        }*/
        // Select checkboxes using index (1,3,6 → Tue, Thu, Sun)
        const indexes=[1,3,6]
    for(const i of indexes){
      await allCheckboxes[i].check()
      await expect(allCheckboxes[i]).toBeChecked()

        }
    // Select checkbox with label "Fri"
    const friCheckbox = page.getByLabel(' Fri')
    await friCheckbox.click();
    await expect(friCheckbox).toBeChecked();   
    });
    // Submit Button Validation 
    test('Submit Button Validation ',async({page})=>{
        const submitButton = page.getByRole('button',{name:'submit'}).first();
        await expect(submitButton).toBeVisible();
        await submitButton.click()
        await expect(submitButton).toBeEnabled()
    });
    // Additional (Recommended) Test Cases 
    test('Additional (Recommended) Test Cases ',async({page})=>{
        const nameField = page.getByLabel('Full name')
        const emailField = page.getByLabel('Email')
        const phoneField = page.getByLabel('Phone')
        const addressField = page.getByLabel('Address')
        const submitButton = page.getByRole('button',{name:' Submit'}).first()
        const errorMessage = page.locator('.error-message')

        await nameField.fill('');
        await emailField.fill('');
        await phoneField.fill('');
        await addressField.fill('');
        await submitButton.click();
        await expect(errorMessage).toBeVisible();
        await expect(errorMessage).toContainText('Please fix the following:');
    });
    // Enter invalid email format 
    test('Enter invalid email format ',async({page})=>{
        const emailField = page.getByLabel('Email')
        await emailField.fill('xyz.com');
        const submitButton = page.getByRole('button',{name:' Submit'}).first()
        await submitButton.click();
        const errorMessage = page.locator('.error-message')
        await expect(errorMessage).toBeVisible();
        await expect(errorMessage).toContainText('Please enter a valid email address.')
    });
    // Enter more than 15 chars in name 
    test('Enter more than 15 chars in name ',async({page})=>{
        const nameField = page.getByLabel('Full name')
        await nameField.fill('ABCDEFG123456789Shabana')
        await expect(nameField).toHaveValue('ABCDEFG12345678')
        await expect(nameField).toHaveValue(/.{15}/)
    });
    // Enter alphabets in phone field 
    test('Enter alphabets in phone field ',async({page})=>{
        const phoneField = page.getByLabel('phone');
        await phoneField.fill('123456abcdflki7890')
        await expect(phoneField).toHaveValue(/^[^A-Za-z]*$/);
    });
});