import { test, expect } from '@playwright/test';

test('should login successfully', async ({ page }) => {
  await page.goto('/');
  // const email = process.env.LOGIN_EMAIL || '';
  // const password = process.env.LOGIN_PASSWORD || '';
  // await page.locator('#loginForm_email').fill(email);
  // await page.locator('#loginForm_password').fill(password);
  // await page.locator('button:has-text("Đăng nhập")').click();
  // await page.getByText('Phiên bản trường').click();
  await page.fill('#loginForm_email', process.env.LOGIN_EMAIL);
  await page.fill('#loginForm_password', process.env.LOGIN_PASSWORD);
  await page.getByRole('button', {
  name: 'Đăng nhập'
}).click();;
  await page.getByRole('button', { name: 'Phiên bản trường' }).click();
  await expect(page).toHaveURL('/dashboard');
});