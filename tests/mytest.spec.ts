import {test, expect } from '@playwright/test';

/* test("verify the title of the page",async({page})=>{
    await page.goto('https://pmwf-qa.blueridgedev.net/login')
    await expect(page).toHaveTitle(/Project Management/);
    const logo = page.locator('img[alt*="Logo"]');
    await expect(logo).toBeVisible();
    await page.fill('#username', 'PriyankaG@oneblueridge.com');
    await page.fill('#password', '12345');
    await page.click('button[type="submit"]');
    test("verify the navigation to project templates page",async({page})=>{    
    await page.getByRole('link', { #name: 'Project Templates' }).click();
    await expect(page).toHaveURL(/project-templates/);
}); */

test.beforeEach(async ({ page }) => {
    await page.goto('https://pmwf-qa.blueridgedev.net/login');
    await page.fill('#username', 'PriyankaG@oneblueridge.com');
    await page.fill('#password', '12345');

    await Promise.all([
        page.click('button[type="submit"]')
    ]);
});

test("verify the title of the page", async ({ page }) => {
    await expect(page).toHaveTitle(/Project Management/);
});

test("verify navigation to project templates page", async ({ page }) => {
    await page.getByRole('link', { name: 'Project Templates' }).click();
    await expect(page).toHaveURL(/project-templates/);
});
test("verify navigation to create template page", async ({ page }) => {
    await page.getByRole('button', { name: 'Create new project template' }).click();
    await expect(page).toHaveURL(/project-templates/);
});