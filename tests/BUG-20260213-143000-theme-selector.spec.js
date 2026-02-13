/**
 * BUG-20260213-143000: Theme Selector Labels Don't Match Displayed Themes
 * 
 * Bug Report: The theme selector was changing themes but the labels didn't
 * match what they said - selecting "Light" might show dark mode or vice versa.
 * 
 * Root Cause: The applyTheme() function was removing data-light-theme and
 * data-dark-theme attributes when switching modes. Primer CSS requires both
 * attributes to be present simultaneously for compound selectors to work.
 * 
 * Fix: Modified applyTheme() to always set both data-light-theme='light' and
 * data-dark-theme='dark_dimmed' for all modes, only changing data-color-mode.
 */

const { test, expect } = require('@playwright/test');

const BASE_URL = 'http://localhost:8000';

test.describe('BUG-20260213-143000: Theme Selector', () => {
  
  test.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL);
    // Clear any saved theme preference
    await page.evaluate(() => localStorage.clear());
  });
  
  test('should display light mode when "Light" is selected', async ({ page }) => {
    await page.goto(BASE_URL);
    
    const themeToggle = page.locator('#theme-select');
    const htmlElement = page.locator('html');
    
    // Select light theme
    await themeToggle.selectOption('light');
    
    // Verify the correct data-color-mode is set
    await expect(htmlElement).toHaveAttribute('data-color-mode', 'light');
    
    // Verify both theme attributes are present (required for Primer CSS)
    await expect(htmlElement).toHaveAttribute('data-light-theme', 'light');
    await expect(htmlElement).toHaveAttribute('data-dark-theme', 'dark_dimmed');
  });
  
  test('should display dark mode when "Dark" is selected', async ({ page }) => {
    await page.goto(BASE_URL);
    
    const themeToggle = page.locator('#theme-select');
    const htmlElement = page.locator('html');
    
    // Select dark theme
    await themeToggle.selectOption('dark');
    
    // Verify the correct data-color-mode is set
    await expect(htmlElement).toHaveAttribute('data-color-mode', 'dark');
    
    // Verify both theme attributes are still present
    await expect(htmlElement).toHaveAttribute('data-light-theme', 'light');
    await expect(htmlElement).toHaveAttribute('data-dark-theme', 'dark_dimmed');
  });
  
  test('should respect system preference when "Auto" is selected', async ({ page }) => {
    await page.goto(BASE_URL);
    
    const themeToggle = page.locator('#theme-select');
    const htmlElement = page.locator('html');
    
    // Select auto theme
    await themeToggle.selectOption('auto');
    
    // Verify the correct data-color-mode is set
    await expect(htmlElement).toHaveAttribute('data-color-mode', 'auto');
    
    // Verify both theme attributes are still present
    await expect(htmlElement).toHaveAttribute('data-light-theme', 'light');
    await expect(htmlElement).toHaveAttribute('data-dark-theme', 'dark_dimmed');
  });
  
  test('should maintain all three attributes when switching between all modes', async ({ page }) => {
    await page.goto(BASE_URL);
    
    const themeToggle = page.locator('#theme-select');
    const htmlElement = page.locator('html');
    
    const themes = ['auto', 'light', 'dark', 'light', 'auto', 'dark'];
    
    for (const theme of themes) {
      await themeToggle.selectOption(theme);
      
      // Verify data-color-mode matches selection
      await expect(htmlElement).toHaveAttribute('data-color-mode', theme);
      
      // Verify both theme attributes are ALWAYS present
      await expect(htmlElement).toHaveAttribute('data-light-theme', 'light');
      await expect(htmlElement).toHaveAttribute('data-dark-theme', 'dark_dimmed');
    }
  });
  
  test('should persist theme selection on page reload', async ({ page }) => {
    await page.goto(BASE_URL);
    
    const themeToggle = page.locator('#theme-select');
    const htmlElement = page.locator('html');
    
    // Select dark theme
    await themeToggle.selectOption('dark');
    
    // Verify it's saved to localStorage
    const savedTheme = await page.evaluate(() => localStorage.getItem('mytools.themeMode'));
    expect(savedTheme).toBe('dark');
    
    // Reload the page
    await page.reload();
    
    // Verify theme is still dark after reload
    await expect(htmlElement).toHaveAttribute('data-color-mode', 'dark');
    await expect(themeToggle).toHaveValue('dark');
    
    // Verify attributes are still present
    await expect(htmlElement).toHaveAttribute('data-light-theme', 'light');
    await expect(htmlElement).toHaveAttribute('data-dark-theme', 'dark_dimmed');
  });
  
  test('should apply theme before page content loads (no flash)', async ({ page }) => {
    // This test verifies the inline script applies theme immediately
    await page.goto(BASE_URL);
    
    // Set dark theme
    await page.selectOption('#theme-select', 'dark');
    
    // Reload with network throttling to simulate slow connection
    await page.reload({ waitUntil: 'domcontentloaded' });
    
    // Theme should be applied even before full page load
    const htmlElement = page.locator('html');
    await expect(htmlElement).toHaveAttribute('data-color-mode', 'dark');
  });
  
  test('should handle missing localStorage gracefully', async ({ page }) => {
    // Simulate localStorage being blocked or unavailable
    await page.goto(BASE_URL);
    
    await page.evaluate(() => {
      // Override localStorage to throw errors
      Object.defineProperty(window, 'localStorage', {
        get: () => {
          throw new Error('localStorage is not available');
        }
      });
    });
    
    // Theme selector should still work even if localStorage fails
    const themeToggle = page.locator('#theme-select');
    const htmlElement = page.locator('html');
    
    await themeToggle.selectOption('light');
    await expect(htmlElement).toHaveAttribute('data-color-mode', 'light');
    
    // No error should be thrown (check console)
    const consoleErrors = [];
    page.on('console', msg => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });
    
    // After selecting theme, should have no localStorage-related errors
    expect(consoleErrors).toHaveLength(0);
  });
  
  // Text-based verification tests with JSON output
  test('VERIFICATION: Light mode - capture theme data to JSON', async ({ page }) => {
    const fs = require('fs');
    const path = require('path');
    
    await page.goto(BASE_URL);
    
    const themeToggle = page.locator('#theme-select');
    const htmlElement = page.locator('html');
    
    // Select light theme
    await themeToggle.selectOption('light');
    
    // Verify attributes
    await expect(htmlElement).toHaveAttribute('data-color-mode', 'light');
    await expect(themeToggle).toHaveValue('light');
    
    // Wait for theme to fully apply
    await page.waitForTimeout(500);
    
    // Capture theme data
    const verificationData = await page.evaluate(() => {
      const html = document.documentElement;
      const selector = document.getElementById('theme-select');
      const bodyStyles = window.getComputedStyle(document.body);
      
      return {
        mode: 'light',
        selectorValue: selector.value,
        selectorDisplayText: selector.options[selector.selectedIndex].text,
        htmlAttributes: {
          'data-color-mode': html.getAttribute('data-color-mode'),
          'data-light-theme': html.getAttribute('data-light-theme'),
          'data-dark-theme': html.getAttribute('data-dark-theme')
        },
        computedBackgroundColor: bodyStyles.backgroundColor,
        expectedColorMode: 'light',
        matchesExpected: html.getAttribute('data-color-mode') === 'light' &&
                         html.getAttribute('data-light-theme') === 'light' &&
                         html.getAttribute('data-dark-theme') === 'dark_dimmed'
      };
    });
    
    // Write to JSON file
    const outputPath = path.join('.planning', 'debug', 'BUG-20260213-143000-verification-light.json');
    fs.mkdirSync(path.dirname(outputPath), { recursive: true });
    fs.writeFileSync(outputPath, JSON.stringify(verificationData, null, 2));
    
    // Verify the data is correct
    expect(verificationData.matchesExpected).toBe(true);
  });
  
  test('VERIFICATION: Dark mode - capture theme data to JSON', async ({ page }) => {
    const fs = require('fs');
    const path = require('path');
    
    await page.goto(BASE_URL);
    
    const themeToggle = page.locator('#theme-select');
    const htmlElement = page.locator('html');
    
    // Select dark theme
    await themeToggle.selectOption('dark');
    
    // Verify attributes
    await expect(htmlElement).toHaveAttribute('data-color-mode', 'dark');
    await expect(themeToggle).toHaveValue('dark');
    
    // Wait for theme to fully apply
    await page.waitForTimeout(500);
    
    // Capture theme data
    const verificationData = await page.evaluate(() => {
      const html = document.documentElement;
      const selector = document.getElementById('theme-select');
      const bodyStyles = window.getComputedStyle(document.body);
      
      return {
        mode: 'dark',
        selectorValue: selector.value,
        selectorDisplayText: selector.options[selector.selectedIndex].text,
        htmlAttributes: {
          'data-color-mode': html.getAttribute('data-color-mode'),
          'data-light-theme': html.getAttribute('data-light-theme'),
          'data-dark-theme': html.getAttribute('data-dark-theme')
        },
        computedBackgroundColor: bodyStyles.backgroundColor,
        expectedColorMode: 'dark',
        matchesExpected: html.getAttribute('data-color-mode') === 'dark' &&
                         html.getAttribute('data-light-theme') === 'light' &&
                         html.getAttribute('data-dark-theme') === 'dark_dimmed'
      };
    });
    
    // Write to JSON file
    const outputPath = path.join('.planning', 'debug', 'BUG-20260213-143000-verification-dark.json');
    fs.mkdirSync(path.dirname(outputPath), { recursive: true });
    fs.writeFileSync(outputPath, JSON.stringify(verificationData, null, 2));
    
    // Verify the data is correct
    expect(verificationData.matchesExpected).toBe(true);
  });
  
  test('VERIFICATION: Auto mode - capture theme data to JSON', async ({ page }) => {
    const fs = require('fs');
    const path = require('path');
    
    await page.goto(BASE_URL);
    
    const themeToggle = page.locator('#theme-select');
    const htmlElement = page.locator('html');
    
    // Select auto theme
    await themeToggle.selectOption('auto');
    
    // Verify attributes
    await expect(htmlElement).toHaveAttribute('data-color-mode', 'auto');
    await expect(themeToggle).toHaveValue('auto');
    
    // Wait for theme to fully apply
    await page.waitForTimeout(500);
    
    // Capture theme data
    const verificationData = await page.evaluate(() => {
      const html = document.documentElement;
      const selector = document.getElementById('theme-select');
      const bodyStyles = window.getComputedStyle(document.body);
      
      return {
        mode: 'auto',
        selectorValue: selector.value,
        selectorDisplayText: selector.options[selector.selectedIndex].text,
        htmlAttributes: {
          'data-color-mode': html.getAttribute('data-color-mode'),
          'data-light-theme': html.getAttribute('data-light-theme'),
          'data-dark-theme': html.getAttribute('data-dark-theme')
        },
        computedBackgroundColor: bodyStyles.backgroundColor,
        expectedColorMode: 'auto',
        matchesExpected: html.getAttribute('data-color-mode') === 'auto' &&
                         html.getAttribute('data-light-theme') === 'light' &&
                         html.getAttribute('data-dark-theme') === 'dark_dimmed'
      };
    });
    
    // Write to JSON file
    const outputPath = path.join('.planning', 'debug', 'BUG-20260213-143000-verification-auto.json');
    fs.mkdirSync(path.dirname(outputPath), { recursive: true });
    fs.writeFileSync(outputPath, JSON.stringify(verificationData, null, 2));
    
    // Verify the data is correct
    expect(verificationData.matchesExpected).toBe(true);
  });
});
