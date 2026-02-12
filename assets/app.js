// Card grid renderer - populates dashboard from data.js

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
 * Initialize the dashboard once DOM is ready
 */
function initDashboard() {
  // Verify data is available
  if (typeof window.dashboardData === 'undefined') {
    console.error('Dashboard data not found. Make sure data.js is loaded before app.js');
    return;
  }

  const data = window.dashboardData;

  // Render repos and tools
  renderCards(data.repos, 'repos-grid');
  renderCards(data.tools, 'tools-grid');
}

// Wait for DOM to be ready before initializing
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initDashboard);
} else {
  // DOM is already ready
  initDashboard();
}
