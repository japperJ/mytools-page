# Browser Testing with Playwright

This directory contains browser tests for UI functionality. All UI changes MUST be verified with Playwright tests before being considered complete.

## Setup

```bash
# Install Playwright (one-time setup)
npm init -y  # Creates package.json if needed
npm install -D @playwright/test
npx playwright install chromium

# The tests directory already exists
```

## Running Tests

```bash
# Start local server first
python -m http.server 8000
# Or: npx http-server

# In another terminal, run tests
npx playwright test

# Run specific test file
npx playwright test tests/theme-toggle.spec.js

# Run with headed browser (see what's happening)
npx playwright test --headed

# Debug mode (step through tests)
npx playwright test --debug
```

## When to Write Tests

**MANDATORY for:**
- Visual/UI changes (layout, styling, theme, colors)
- DOM manipulation (element creation, removal, modification)
- User interactions (clicks, keyboard, forms, navigation)
- Client-side state (localStorage, sessionStorage, cookies)
- Dynamic content (search, filters, toggles, animations)

**OPTIONAL for:**
- Backend-only changes
- Documentation updates
- Build script modifications

## Test File Naming

- Feature tests: `tests/[feature-name].spec.js`
- Bug reproduction: `tests/BUG-[timestamp]-[description].spec.js`

## Writing Tests

See `tests/TEMPLATE.spec.js` for a complete example.

### Basic Structure

```javascript
const { test, expect } = require('@playwright/test');

test.describe('Feature Name', () => {
  test('should do something specific', async ({ page }) => {
    // 1. Navigate to page
    await page.goto('http://localhost:8000');
    
    // 2. Perform actions
    await page.click('#some-button');
    await page.fill('#input', 'value');
    
    // 3. Assert expected behavior
    await expect(page.locator('.result')).toHaveText('Expected');
  });
});
```

## Common Test Patterns

### Theme Testing
```javascript
await page.selectOption('#theme-toggle', 'dark');
await expect(page.locator('html')).toHaveAttribute('data-color-mode', 'dark');
```

### Search/Filter
```javascript
await page.fill('#search-input', 'test query');
await expect(page.locator('.card:visible')).toHaveCount(3);
```

### localStorage Persistence
```javascript
await page.selectOption('#theme-toggle', 'dark');
const theme = await page.evaluate(() => localStorage.getItem('theme'));
expect(theme).toBe('dark');

// Verify after reload
await page.reload();
await expect(page.locator('html')).toHaveAttribute('data-color-mode', 'dark');
```

### Accessibility
```javascript
await expect(page.locator('#search-input')).toHaveAttribute('aria-label');
await page.keyboard.press('Tab');
await expect(page.locator('#search-input')).toBeFocused();
```

## Debugging Failed Tests

```bash
# Run with trace (records everything)
npx playwright test --trace on

# View trace
npx playwright show-report

# Run in headed mode to watch
npx playwright test --headed --workers=1

# Pause test at specific point
await page.pause();  # Add this line in test
```

## CI/CD Integration

Add to your workflow:

```yaml
- name: Install Playwright
  run: |
    npm install -D @playwright/test
    npx playwright install chromium

- name: Start server
  run: python -m http.server 8000 &
  
- name: Run tests
  run: npx playwright test
```

## Best Practices

1. **Test behavior, not implementation** - Test what the user sees/does
2. **Use data-testid for stability** - Avoid relying on CSS classes that might change
3. **Wait for elements properly** - Use `await expect()` not `setTimeout()`
4. **Clean state between tests** - Each test should be independent
5. **Test the unhappy path** - Don't just test success cases

## Resources

- [Playwright Docs](https://playwright.dev/)
- [Locators Guide](https://playwright.dev/docs/locators)
- [Assertions](https://playwright.dev/docs/test-assertions)
- [Best Practices](https://playwright.dev/docs/best-practices)
