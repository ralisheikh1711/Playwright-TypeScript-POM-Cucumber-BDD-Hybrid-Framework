import{test, expect} from '@playwright/test';

test('Autowaiting and Timeouts', async ({ page }) => {
    await page.goto('https://demowebshop.tricentis.com/'); 
    
    //Assertion Autowait works
    await expect(page).toHaveURL('https://demowebshop.tricentis.com/'); // Verify the page URL
    await expect(page).toHaveTitle('Demo Web Shop'); // Verify the page title 
    
    //Assertion, Actions - Autowait works
    await page.getByRole('link', { name: 'Register' }).click(); // click on the register link

await page.locator('#gender-male').check(); // Select the Male radio button
await page.getByLabel('First name:').fill('Test'); // Fill the First Name field
await page.getByLabel('Last name:').fill('Automation'); // Fill the Last Name field
await page.getByLabel('Email:').fill('test.automation@example.com'); // Fill the Email field


});