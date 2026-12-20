import {test,expect,Locator} from "@playwright/test"
test("verify the playwright locators",async({page})=>{
    test.setTimeout(60000);
    await page.goto("http://127.0.0.1:5500/tests/app.html");

    // 
    const primaryAction = page.getByRole("button",{ name: "Primary Action"});
    await  expect(primaryAction).toBeVisible();
    primaryAction.click();

    const usernameText = page.getByRole("textbox", { name: "Username:" })
    await expect(usernameText).toBeVisible();
    await usernameText.fill("Shabana");

    const acceptCheckbox=  page.getByRole("checkbox",{name:"Accept terms"});
    await acceptCheckbox.click();
    await expect (acceptCheckbox).toBeChecked();
    

    const homeLink = page.getByRole("navigation").first().getByRole("link", { name: "Home" });
    await expect(homeLink).toBeVisible();
    await homeLink.click();

    const productLink = page.getByRole("navigation").first().getByRole("link", { name: "Products" });
    await expect(productLink).toBeVisible();
    await productLink.click();

    const listText = page.getByText("List item 1");
    await expect (listText).toBeVisible();
    await listText.click();
    
    const emailAddr =  page.getByLabel("Email Address:");
    await expect(emailAddr).toBeVisible();
    await emailAddr.fill("shabana@gmail.com");

    const passwordText = page.getByLabel("Password:");
    await expect(passwordText).toBeVisible();
    await passwordText.fill("1234");

    const ageText = page.getByLabel("Your Age:");
    await expect(ageText).toBeVisible();
    await ageText.fill("17");

    const standardClick = page.getByLabel(" Standard")
    await expect(standardClick).toBeVisible();
    await standardClick.click();

    const name = page.getByPlaceholder("Enter your full name");
    await expect(name).toBeVisible();
    await name.fill("Shabana Parveen");

    const phone = page.getByPlaceholder("Phone number (xxx-xxx-xxxx)");
    await expect(phone).toBeVisible();
    await phone.fill("9098970768");

    const text = page.getByPlaceholder("Type your message here...");
    await expect(text).toBeVisible();
    await text.fill("Today is my Birthday would like to join");

    const search = page.getByPlaceholder("Search products..." );
    await expect(search).toBeVisible();
    await search.fill("laptop");

    const image = page.getByAltText("logo image");
    await expect(image).toBeVisible();
    
    const homeText = page.getByText("Home").first();
    await expect(homeText).toBeVisible();
    await homeText.click();
    // directly locate testId attribute with the value
    const johnName = page.getByTestId("profile-name");
    await expect(johnName).toBeVisible();

    const johnEmail = page.getByTestId("profile-email");
    await expect(johnEmail).toBeVisible();

    const editButton= page.getByTestId("edit-profile-btn");
    await expect(editButton).toBeVisible();
    await editButton.click();

    const productA =page.getByTestId("product-name");
    await expect(productA).toBeVisible();

    const homeLink2 = page.getByTestId("nav-home");
    await expect (homeLink2).toBeVisible();
    await homeLink2.click();
});