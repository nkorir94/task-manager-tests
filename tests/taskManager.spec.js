import { test, expect } from '@playwright/test';

test.describe('Task Manager App', () => {
  
  test('user can log in', async ({ page }) => {
    await page.goto('https://your-taskmanager-app.com/login');
    await page.fill('#email', 'testuser@example.com');
    await page.fill('#password', 'password123');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL(/dashboard/);
  });

  test('user can add a new task', async ({ page }) => {
    await page.goto('https://your-taskmanager-app.com/dashboard');
    await page.fill('#new-task-input', 'Write Playwright tests');
    await page.click('#add-task-button');
    await expect(page.locator('.task-item')).toContainText('Write Playwright tests');
  });

  test('user can mark a task as completed', async ({ page }) => {
    await page.goto('https://your-taskmanager-app.com/dashboard');
    await page.click('.task-item >> text=Write Playwright tests');
    await expect(page.locator('.task-item.completed')).toContainText('Write Playwright tests');
  });

  test('user can delete a task', async ({ page }) => {
    await page.goto('https://your-taskmanager-app.com/dashboard');
    await page.click('.task-item >> text=Write Playwright tests >> button.delete');
    await expect(page.locator('.task-item')).not.toContainText('Write Playwright tests');
  });

});
