/**
 * TEST TEMPLATE
 * 
 * Copy this file and rename it to match your feature:
 * - tests/feature-name.spec.js (for new features)
 * - tests/BUG-YYYYMMDD-HHMMSS-description.spec.js (for bug fixes)
 * 
 * Replace all [PLACEHOLDER] values with your actual test data.
 */

const { test, expect } = require('@playwright/test');

// Base URL - update if your server runs on a different port
const BASE_URL = 'http://localhost:8000';

test.describe('[FEATURE NAME]', () => {
  
  // Runs before each test in this describe block
  test.beforeEach(async ({ page }) => {
    // Navigate to the page
    await page.goto(BASE_URL);
    
    // Optional: Clear localStorage if needed
    // await page.evaluate(() => localStorage.clear());
  });
  
  test('should [EXPECTED BEHAVIOR]', async ({ page }) => {
    // 1. ARRANGE - Set up test conditions
    // Example: const searchInput = page.locator('#search-input');
    
    // 2. ACT - Perform the action
    // Example: await searchInput.fill('test query');
    
    // 3. ASSERT - Verify expected outcome
    // Example: await expect(page.locator('.card:visible')).toHaveCount(3);
  });
  
  test('should handle [EDGE CASE]', async ({ page }) => {
    // Test edge cases, error states, empty states, etc.
  });
  
  test('should be accessible', async ({ page }) => {
    // Check ARIA labels, keyboard navigation, focus management
    // Example:
    // await expect(page.locator('#search-input')).toHaveAttribute('aria-label');
    // await page.keyboard.press('Tab');
    // await expect(page.locator('#search-input')).toBeFocused();
  });
});

// =============================================================================
// COMMON EXAMPLES
// =============================================================================

/**
 * Example 1: Theme Toggle Test
 */
test.describe.skip('Theme Toggle Example', () => {
  test('should switch between themes', async ({ page }) => {
    await page.goto(BASE_URL);
    
    const htmlElement = page.locator('html');
    const themeToggle = page.locator('#theme-toggle');
    
    // Test each theme option
    const themes = ['auto', 'light', 'dark'];
    for (const theme of themes) {
      await themeToggle.selectOption(theme);
      await expect(htmlElement).toHaveAttribute('data-color-mode', theme);
    }
  });
  
  test('should persist theme preference', async ({ page }) => {
    await page.goto(BASE_URL);
    
    // Select dark theme
    await page.selectOption('#theme-toggle', 'dark');
    
    // Verify localStorage
    const savedTheme = await page.evaluate(() => localStorage.getItem('theme'));
    expect(savedTheme).toBe('dark');
    
    // Reload and verify it's still dark
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-color-mode', 'dark');
  });
});

/**
 * Example 2: Search/Filter Test
 */
test.describe.skip('Search Filter Example', () => {
  test('should filter cards by search query', async ({ page }) => {
    await page.goto(BASE_URL);
    
    const searchInput = page.locator('#search-input');
    const visibleCards = page.locator('.card:visible');
    
    // Get initial count
    const initialCount = await visibleCards.count();
    
    // Enter search query
    await searchInput.fill('github');
    
    // Wait for results to update
    await page.waitForTimeout(200); // Account for debounce
    
    // Should have fewer results
    const filteredCount = await visibleCards.count();
    expect(filteredCount).toBeLessThan(initialCount);
    
    // Clear search
    await page.click('#clear-search');
    await page.waitForTimeout(200);
    
    // Should show all cards again
    await expect(visibleCards).toHaveCount(initialCount);
  });
  
  test('should show empty state when no results', async ({ page }) => {
    await page.goto(BASE_URL);
    
    await page.fill('#search-input', 'zzz-nonexistent-query-zzz');
    await page.waitForTimeout(200);
    
    await expect(page.locator('#repos-grid .empty-state')).toBeVisible();
    await expect(page.locator('#tools-grid .empty-state')).toBeVisible();
  });
});

/**
 * Example 3: Form Submission Test
 */
test.describe.skip('Form Example', () => {
  test('should submit form with valid data', async ({ page }) => {
    await page.goto(BASE_URL);
    
    // Fill form
    await page.fill('#name-input', 'John Doe');
    await page.fill('#email-input', 'john@example.com');
    
    // Submit
    await page.click('#submit-button');
    
    // Verify success message
    await expect(page.locator('.success-message')).toBeVisible();
  });
  
  test('should show validation errors', async ({ page }) => {
    await page.goto(BASE_URL);
    
    // Submit empty form
    await page.click('#submit-button');
    
    // Verify error messages
    await expect(page.locator('.error-message')).toBeVisible();
  });
});

/**
 * Example 4: Accessibility Test
 */
test.describe.skip('Accessibility Example', () => {
  test('should have proper ARIA labels', async ({ page }) => {
    await page.goto(BASE_URL);
    
    // Check important elements have labels
    await expect(page.locator('#search-input')).toHaveAttribute('aria-label');
    await expect(page.locator('#theme-toggle')).toHaveAttribute('aria-label');
  });
  
  test('should support keyboard navigation', async ({ page }) => {
    await page.goto(BASE_URL);
    
    // Tab through interactive elements
    await page.keyboard.press('Tab');
    await expect(page.locator('#search-input')).toBeFocused();
    
    await page.keyboard.press('Tab');
    await expect(page.locator('#clear-search')).toBeFocused();
  });
});

/**
 * Example 5: Visual Regression Test
 */
test.describe.skip('Visual Example', () => {
  test('should match screenshot', async ({ page }) => {
    await page.goto(BASE_URL);
    
    // Take screenshot
    await expect(page).toHaveScreenshot('homepage.png', {
      fullPage: true,
      // First run creates baseline, subsequent runs compare
    });
  });
  
  test('should look correct in dark mode', async ({ page }) => {
    await page.goto(BASE_URL);
    
    await page.selectOption('#theme-toggle', 'dark');
    
    await expect(page).toHaveScreenshot('homepage-dark.png');
  });
});
