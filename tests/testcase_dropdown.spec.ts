import {test,expect} from "@playwright/test"
const pageUrl = 'https://sdetqa.vercel.app/autoplay.html';

test.describe('Handling dropdowns',()=>{

    test.beforeEach(async({page})=>{
        await page.goto(pageUrl);
        await expect(page.getByText('Autoplay')).toBeVisible();
    })
    test('Single dropdown',async({page})=>{
        const selectCountry = page.locator('#country')
        await expect(selectCountry).toBeVisible();

        await expect(selectCountry).toHaveValue('india');
        // Select by Visible label
        await selectCountry.selectOption({label:'USA'});
        await expect(selectCountry).toHaveValue('usa');

        // Select by option value
        await selectCountry.selectOption({value:'uk'});
        await expect(selectCountry).toHaveValue('uk');

        // Select by index 
        await selectCountry.selectOption({index:3});
        await expect(selectCountry).toHaveValue('germany')

        // combination level selection

        await selectCountry.selectOption({value:'france',label:'France'});
        await expect(selectCountry).toHaveValue('france');

        // select dropdown by option count
        // approach 1
       const option = selectCountry.locator("option")
       await expect(option).toHaveCount(5)

       // approach 2
       const optionMulti = page.locator('#country option');
       await expect(optionMulti).toHaveCount(5);
        // approach 3
       const dropdown =await page.locator('#country option').count()
        expect(dropdown).toBe(5);
        // valdate the option to have Germany
        const optionTexts = await option.allTextContents()
        expect(optionTexts).toContain('Germany')
        // printing/extracting option from drop down
        console.log("options in the drop down:");
        console.log(option)
    });
    test('Multi select drop down select',async({page})=>{
        const colorSelect = page.locator("#colors");
        await expect(colorSelect).toBeVisible();
        await expect(colorSelect).toHaveValue("blue")
        await colorSelect.selectOption([{label:'Red'},{label:'Green'},{label:'Yellow'}]) // label
        await colorSelect.selectOption([{value:'red'},{value:'green'},{value:'blue'}]) // value
        await colorSelect.selectOption([{index:0},{index:2},{index:3}]);
        await expect(colorSelect).toHaveValues(['red','green','yellow']);
    })
    test("sorted option in dropdown",async({page})=>{
        const dropdownOptions = await page.locator("#sorted option").allTextContents();
        console.log("options in drop down",dropdownOptions)

        const originallist=dropdownOptions
        const sortedlist = originallist.sort()

        console.log("Print Original List",originallist)
        console.log("Print sorted list",sortedlist)
        expect(originallist).toEqual(sortedlist)


    })
})