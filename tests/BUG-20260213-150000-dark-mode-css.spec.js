const { test, expect } = require('@playwright/test');

test.describe('BUG-20260213-150000: Dark Mode Shows White Background', () => {
  test('reproduces the bug - dark mode has white background', async ({ page }) => {
    // Navigate to the page
    await page.goto('http://localhost:8000');
    
    // Select dark theme
    await page.selectOption('#theme-select', 'dark');
    
    // Wait for theme to apply
    await page.waitForTimeout(100);
    
    // Check HTML attributes are set correctly
    const htmlElement = page.locator('html');
    await expect(htmlElement).toHaveAttribute('data-color-mode', 'dark');
    await expect(htmlElement).toHaveAttribute('data-dark-theme', 'dark_dimmed');
    
    // Check the computed background color of the body
    // This should fail before fix - body background should be dark, but it's white
    const bodyBgColor = await page.evaluate(() => {
      return window.getComputedStyle(document.body).backgroundColor;
    });
    
    console.log('Body background color:', bodyBgColor);
    
    // BUG: This assertion will fail because background is white (rgb(255, 255, 255))
    // instead of a dark color like rgb(13, 17, 23) or similar
    expect(bodyBgColor).not.toBe('rgb(255, 255, 255)');
  });

  test('verifies CSS variable is undefined for dark mode', async ({ page }) => {
    await page.goto('http://localhost:8000');
    await page.selectOption('#theme-select', 'dark');
    await page.waitForTimeout(100);
    
    // Check if --color-canvas-default CSS variable is defined for dark mode
    const canvasDefault = await page.evaluate(() => {
      const html = document.documentElement;
      return window.getComputedStyle(html).getPropertyValue('--color-canvas-default');
    });
    
    console.log('--color-canvas-default value:', canvasDefault);
    
    // If this is white or empty, it confirms the CSS variable is not properly defined for dark mode
    // In a proper dark theme, this should be a dark color like #0d1117
    expect(canvasDefault.trim()).not.toBe('#ffffff');
    expect(canvasDefault.trim()).not.toBe('rgb(255, 255, 255)');
  });

  test('documents that light theme selector is being used even in dark mode', async ({ page }) => {
    await page.goto('http://localhost:8000');
    
    // Set light mode first to get baseline
    await page.selectOption('#theme-select', 'light');
    await page.waitForTimeout(100);
    
    const lightBgColor = await page.evaluate(() => {
      return window.getComputedStyle(document.body).backgroundColor;
    });
    
    // Now set dark mode
    await page.selectOption('#theme-select', 'dark');
    await page.waitForTimeout(100);
    
    const darkBgColor = await page.evaluate(() => {
      return window.getComputedStyle(document.body).backgroundColor;
    });
    
    console.log('Light mode background:', lightBgColor);
    console.log('Dark mode background:', darkBgColor);
    
    // BUG: These will be the same color because both use light theme CSS
    expect(lightBgColor).not.toBe(darkBgColor);
  });
});
