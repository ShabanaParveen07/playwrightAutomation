/* import{test,expect} from "@playwright/test"
test('Verify Frame 1 input field ',async({page})=>{
    await page.goto('https://ui.vision/demo/webtest/frames/')
    const frame1 = page.frameLocator('frame[src="frame_1.html"]');
    await frame1.locator('input[name="mytext1"]').fill('welcome')
    await expect(frame1.locator('input[name="mytext1"]')).toHaveValue('welcome')
})
test('Verify Frame 2 input field',async({page})=>{
    await page.goto('https://ui.vision/demo/webtest/frames/')
    const frame2 = page.frameLocator('frame[src="frame_2.html"]');
    await frame2.locator('input[name="mytext2"]').fill('Suneel');
    await expect(frame2.locator('input[name="mytext2"]')).toHaveValue('Suneel')
})
test('Verify Frame 3 parent frame textbox',async({page})=>{
    await page.goto('https://ui.vision/demo/webtest/frames/')
    const frame3 = page.frameLocator('frame[src="frame_3.html"]');
    await frame3.locator('input[name="mytext3"]').fill('You are in Frame 3 - Teal')
    const childFRame = frame3.frameLocator('iframe')
    await childFRame.getByRole('radio',{name:'Hi, I am the UI.Vision IDE'}).click();
    await childFRame.getByRole('checkbox',{name:'Form Autofilling'}).click();
    await childFRame.getByRole('button',{name:'Next'}).click();
    const shortText = childFRame.getByRole('textbox',{name:'Enter a short text'})
    shortText.fill('We are here')
    await expect(shortText).toHaveValue('We are here')

    const longAns = childFRame.getByRole('textbox',{name:'Enter a long answer'})
    longAns.fill('We are able to access all element in child frame')
    await expect(longAns).toHaveValue('We are able to access all element in child frame')
    const submitButton = childFRame.getByRole('button',{name:'Submit'}).click();

    // confirmation message
    const message = await childFRame.locator('.vHW8K').innerText()
    console.log(message)
    expect(message).toContain('Thank you for testing the UI.Vision')    
})
test('Verify Frame 4 textbox',async({page})=>{
    page.goto('https://ui.vision/demo/webtest/frames/')
    const frame4 = page.frameLocator('frame[src="frame_4.html"]')
    await frame4.locator('input[name="mytext4"]').fill('Frame 4 Text')
    await expect(frame4.locator('input[name="mytext4"]')).toHaveValue('Frame 4 Text')
})
test('Verify Frame 5 textbox',async({page})=>{
    await page.goto('https://ui.vision/demo/webtest/frames/')
    const frame5 = page.frameLocator('frame[src="frame_5.html"]')
    await frame5.locator('input[name="mytext5"]').fill('Playwright')
    await expect(frame5.locator('input[name="mytext5"]')).toHaveValue('Playwright')
    await frame5.getByRole('link',{name:'https://a9t9.com'}).click()
    const logoImage = frame5.getByAltText('Ui.Vision').first()
    //const logoImage = frame5.locator('img.responsive-img').first()
    await expect(logoImage).toBeVisible();
}) */
import {test,expect} from "@playwright/test"
test('iframe practicse',async ({page})=>{
    //await page.goto('https://the-internet.herokuapp.com/nested_frames')
    // Left FRame code
    /* const topFrame = page.frameLocator('frame[src="/frame_top"]')

    const frameLeft = topFrame.frameLocator('frame[src="/frame_left"]')
    const leftText = frameLeft.getByText('LEFT')
    await expect(leftText).toBeVisible() */

    // Middle Frame code
    //const topFRame = page.frameLocator('frame[src="/frame_top"]')
    /* const middleFRame = topFRame.frameLocator('frame[src="/frame_middle"]')
    const middleText = middleFRame.getByText('MIDDLE')
    await expect(middleText).toBeVisible(); */
    // Right FRame code
    /* const rightFRame = topFRame.frameLocator('frame[src="/frame_right"]')
    const rightText = rightFRame.getByText('RIGHT')
    await expect(rightText).toBeVisible() */

    //Bottom Frame
   /*  const bottomFrame= page.frameLocator('frame[src="/frame_bottom"]')
    const bottomFRameText = bottomFrame.getByText('BOTTOM')    
    await expect(bottomFRameText).toBeVisible() */

    await page.goto('https://the-internet.herokuapp.com/iframe')
    const iframePage = page.frameLocator("#mce_0_ifr")
    const iframeText = iframePage.locator('body')
    await expect(iframeText).toBeVisible()

})