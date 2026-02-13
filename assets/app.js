// Card grid renderer - populates dashboard from data.js

// ============================================================================
// Theme Module - Primer CSS color modes with localStorage persistence
// ============================================================================

/**
 * Loads theme preference from localStorage with best-effort error handling
 * @returns {string} - Theme mode: 'auto', 'light', or 'dark' (defaults to 'auto')
 */
function loadThemePreference() {
  try {
    const stored = localStorage.getItem('mytools.themeMode');
    if (stored === 'light' || stored === 'dark' || stored === 'auto') {
      return stored;
    }
  } catch (e) {
    // localStorage unavailable (file:// protocol, privacy settings, etc.)
    console.warn('Theme preference could not be loaded:', e.message);
  }
  return 'auto'; // Default fallback
}

/**
 * Saves theme preference to localStorage with best-effort error handling
 * @param {string} mode - Theme mode to save
 */
function saveThemePreference(mode) {
  try {
    localStorage.setItem('mytools.themeMode', mode);
  } catch (e) {
    // localStorage unavailable - fail silently, theme still works for session
    console.warn('Theme preference could not be saved:', e.message);
  }
}

/**
 * Applies theme to the document by setting Primer CSS data attributes
 * @param {string} mode - Theme mode: 'auto', 'light', or 'dark'
 */
function applyTheme(mode) {
  const html = document.documentElement;
  
  switch (mode) {
    case 'light':
      html.setAttribute('data-color-mode', 'light');
      html.setAttribute('data-light-theme', 'light');
      html.setAttribute('data-dark-theme', 'dark_dimmed');
      break;
    
    case 'dark':
      html.setAttribute('data-color-mode', 'dark');
      html.setAttribute('data-light-theme', 'light');
      html.setAttribute('data-dark-theme', 'dark_dimmed');
      break;
    
    case 'auto':
    default:
      html.setAttribute('data-color-mode', 'auto');
      html.setAttribute('data-light-theme', 'light');
      html.setAttribute('data-dark-theme', 'dark_dimmed');
      break;
  }
}

/**
 * Initializes theme control and applies saved preference
 */
function initThemeControl() {
  const themeSelect = document.getElementById('theme-select');
  
  if (!themeSelect) {
    console.error('Theme select control not found');
    return;
  }
  
  // Load and apply saved preference
  const savedMode = loadThemePreference();
  themeSelect.value = savedMode;
  applyTheme(savedMode);
  
  // Wire up change handler
  themeSelect.addEventListener('change', (e) => {
    const mode = e.target.value;
    applyTheme(mode);
    saveThemePreference(mode);
  });
}

// ============================================================================
// Search & Filter Module
// ============================================================================

// Global state
let allRepos = [];
let allTools = [];
let debounceTimer = null;

/**
 * Precomputes searchable text for an item (lowercase, for efficient filtering)
 * @param {Object} item - Card data with title, description
 * @returns {Object} - Item with added searchText property
 */
function enrichItemWithSearchText(item) {
  const searchableFields = [
    item.title || '',
    item.description || ''
  ].join(' ');
  
  return {
    ...item,
    searchText: searchableFields.toLowerCase()
  };
}

/**
 * Creates an SVG icon element from the local sprite
 * @param {string} iconId - Icon symbol ID (e.g., 'repo', 'tools', 'link-external')
 * @param {string} ariaLabel - Optional accessible label (omit for decorative icons)
 * @returns {SVGElement} - SVG icon element
 */
function createIcon(iconId, ariaLabel = null) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('width', '16');
  svg.setAttribute('height', '16');
  svg.setAttribute('viewBox', '0 0 16 16');
  svg.setAttribute('fill', 'currentColor');
  
  // Decorative icons are hidden from assistive tech
  if (!ariaLabel) {
    svg.setAttribute('aria-hidden', 'true');
  } else {
    svg.setAttribute('aria-label', ariaLabel);
    svg.setAttribute('role', 'img');
  }
  
  const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
  use.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', `assets/icons.svg#icon-${iconId}`);
  
  svg.appendChild(use);
  return svg;
}

/**
 * Creates a card element using Primer-styled markup
 * @param {Object} item - Card data with title, description, href
 * @returns {HTMLElement} - Card element
 */
function createCard(item) {
  const card = document.createElement('a');
  card.className = 'card';
  card.href = normalizeUrl(item.href);
  card.target = '_blank';
  card.rel = 'noopener noreferrer';

  const title = document.createElement('div');
  title.className = 'card-title';
  title.textContent = item.title || 'Untitled';
  
  // Add decorative external link icon
  const externalIcon = createIcon('link-external');
  externalIcon.className = 'card-icon-external';
  title.appendChild(externalIcon);

  const description = document.createElement('div');
  description.className = 'card-description';
  description.textContent = item.description || 'No description available';

  card.appendChild(title);
  card.appendChild(description);

  return card;
}

/**
 * Normalizes and validates URLs, ensuring they have a protocol
 * @param {string} url - URL to normalize
 * @returns {string} - Normalized URL
 */
function normalizeUrl(url) {
  if (!url) return '#';
  
  // If URL doesn't start with http:// or https://, add https://
  if (!/^https?:\/\//i.test(url)) {
    return 'https://' + url;
  }
  
  return url;
}

/**
 * Normalizes and tokenizes a search query
 * @param {string} query - Raw search query
 * @returns {Array} - Array of normalized search tokens
 */
function tokenizeQuery(query) {
  if (!query || typeof query !== 'string') return [];
  
  // Normalize: lowercase, trim, collapse whitespace
  const normalized = query.toLowerCase().trim().replace(/\s+/g, ' ');
  
  // Split into tokens
  return normalized ? normalized.split(' ') : [];
}

/**
 * Filters items based on search tokens (AND semantics)
 * @param {Array} items - Items to filter
 * @param {Array} tokens - Search tokens
 * @returns {Array} - Filtered items
 */
function filterItems(items, tokens) {
  if (!tokens || tokens.length === 0) return items;
  
  return items.filter(item => {
    // All tokens must be found in searchText
    return tokens.every(token => item.searchText.includes(token));
  });
}

/**
 * Updates the search results summary
 * @param {number} repoCount - Number of visible repos
 * @param {number} toolCount - Number of visible tools
 */
function updateResultsSummary(repoCount, toolCount) {
  const summary = document.getElementById('search-results-summary');
  if (!summary) return;
  
  const totalCount = repoCount + toolCount;
  
  if (totalCount === 0) {
    summary.textContent = 'No matching items found.';
  } else {
    summary.textContent = `Showing ${repoCount} repo${repoCount !== 1 ? 's' : ''}, ${toolCount} tool${toolCount !== 1 ? 's' : ''}.`;
  }
}

/**
 * Handles search input and filters both grids
 * @param {string} query - Search query
 */
function handleSearch(query) {
  const tokens = tokenizeQuery(query);
  
  // Filter both collections
  const filteredRepos = filterItems(allRepos, tokens);
  const filteredTools = filterItems(allTools, tokens);
  
  // Re-render grids with filtered data
  renderCards(filteredRepos, 'repos-grid');
  renderCards(filteredTools, 'tools-grid');
  
  // Update result counts
  updateResultsSummary(filteredRepos.length, filteredTools.length);
}

/**
 * Debounced search handler to avoid excessive re-rendering
 * @param {string} query - Search query
 */
function debouncedSearch(query) {
  // Clear existing timer
  if (debounceTimer) {
    clearTimeout(debounceTimer);
  }
  
  // Set new timer (150ms debounce)
  debounceTimer = setTimeout(() => {
    handleSearch(query);
  }, 150);
}

/**
 * Initializes search control event listeners
 */
function initSearchControl() {
  const searchInput = document.getElementById('search-input');
  const clearButton = document.getElementById('clear-search');
  
  if (!searchInput) {
    console.error('Search input not found');
    return;
  }
  
  // Handle input events with debounce
  searchInput.addEventListener('input', (e) => {
    debouncedSearch(e.target.value);
  });
  
  // Handle clear button
  if (clearButton) {
    clearButton.addEventListener('click', () => {
      searchInput.value = '';
      handleSearch(''); // Immediately show all results
      searchInput.focus();
    });
  }
}

/**
 * Renders cards into a container
 * @param {Array} items - Array of card data objects
 * @param {string} containerId - ID of the container element
 */
function renderCards(items, containerId) {
  const container = document.getElementById(containerId);
  
  if (!container) {
    console.error(`Container with ID "${containerId}" not found`);
    return;
  }

  // Clear existing content
  container.innerHTML = '';

  // Validate items array
  if (!Array.isArray(items) || items.length === 0) {
    const emptyMessage = document.createElement('p');
    emptyMessage.className = 'color-fg-muted';
    emptyMessage.textContent = 'No items to display.';
    container.appendChild(emptyMessage);
    return;
  }

  // Create and append cards
  items.forEach(item => {
    const card = createCard(item);
    container.appendChild(card);
  });
}

/**
 * Adds decorative icons to section headings
 */
function addSectionIcons() {
  const reposHeading = document.querySelector('section:first-of-type h2');
  const toolsHeading = document.querySelector('section:last-of-type h2');
  
  if (reposHeading) {
    reposHeading.className = 'h2 mb-3 section-heading';
    reposHeading.prepend(createIcon('repo'));
  }
  
  if (toolsHeading) {
    toolsHeading.className = 'h2 mb-3 section-heading';
    toolsHeading.prepend(createIcon('tools'));
  }
}

/**
 * Initialize the dashboard once DOM is ready
 */
function initDashboard() {
  // Verify data is available
  if (typeof window.dashboardData === 'undefined') {
    console.error('Dashboard data not found. Make sure data.js is loaded before app.js');
    return;
  }

  const data = window.dashboardData;

  // Precompute searchable text for all items
  allRepos = (data.repos || []).map(enrichItemWithSearchText);
  allTools = (data.tools || []).map(enrichItemWithSearchText);

  // Render repos and tools
  renderCards(allRepos, 'repos-grid');
  renderCards(allTools, 'tools-grid');
  
  // Initialize search control
  initSearchControl();
  
  // Initialize theme control
  initThemeControl();
  
  // Add decorative icons to section headings
  addSectionIcons();
  
  // Show initial result counts
  updateResultsSummary(allRepos.length, allTools.length);
}

// Wait for DOM to be ready before initializing
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initDashboard);
} else {
  // DOM is already ready
  initDashboard();
}
