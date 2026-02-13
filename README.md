## This is a very simpel web dashboard, the purpes of it was to test my agent flow https://gist.github.com/japperJ/cdeaa98b5d7dd612d525d73bdc456e28
## and try to trim the agent to behave like i would like them to
look in the folders to see what the agent flow actually make of md files, its a lot but i use it to learn what is it the agents are doing, so the agent are not the quick agents, writes a lot beside the kode  

# MyTools Dashboard

A lightweight static dashboard for organizing tools and resources using GitHub Primer design system.

## Editing Cards

All dashboard content is managed in **`assets/data.js`** — the single source of truth.

### Card Schema

```javascript
{
  "title": "Tool Name",
  "description": "Brief tool description",
  "url": "https://example.com",
  "section": "Development Tools"  // Must match a section name
}
```

To add or edit cards:
1. Open `assets/data.js`
2. Edit the `cards` array following the schema above
3. Save the file
4. Preview your changes (see below)

## Local Preview

Since this is a static site, you need a simple HTTP server (opening `index.html` directly won't work due to ES6 modules).

### Option 1: Python (Recommended)
```bash
# Python 3
python -m http.server 8000

# Then open: http://localhost:8000
```

### Option 2: Node.js
```bash
npx serve

# Or with http-server:
npx http-server
```

### Option 3: VS Code
Install the "Live Server" extension and right-click `index.html` → "Open with Live Server"

## Publishing with GitHub Pages

This repository is configured to publish automatically from the default branch.

### Setup (One-time)
1. Go to repository **Settings** → **Pages**
2. Under "Build and deployment":
   - Source: **Deploy from a branch**
   - Branch: **main** (or your default branch)
   - Folder: **/ (root)**
3. Click **Save**

### Deploying Changes
1. Edit cards in `assets/data.js`
2. Commit and push to the default branch
3. GitHub Pages will rebuild automatically (takes ~1 minute)
4. Visit your Pages URL to see the updates

Your site will be available at: `https://<username>.github.io/<repository-name>/`

## Troubleshooting

### Cards not loading locally?
**Problem:** Opening `index.html` directly with `file://` protocol causes CORS errors with ES6 modules.

**Solution:** Use one of the local preview methods above (HTTP server required).

### Styling looks broken on GitHub Pages?
- Verify all asset paths in `index.html` are relative (no leading `/`)
- Check browser console for 404 errors on CSS/JS files

## Project Structure

```
index.html          # Main dashboard page
assets/
  data.js          # Card data (edit here!)
  app.js           # Card rendering logic
  primer.css       # Primer CSS framework (v21.0.9)
  styles.css       # Custom card styling
```

## Technical Details

- **CSS Framework:** GitHub Primer v21.0.9 (self-hosted, no CDN)
- **JavaScript:** Vanilla ES6 modules (no build step)
- **Browser Support:** Modern browsers with ES6 module support
