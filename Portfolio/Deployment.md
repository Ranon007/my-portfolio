# Deployment Instructions for Sourab Datta Portfolio

To deploy this portfolio website to GitHub Pages, follow these steps:

## Prerequisites

1. Create a GitHub repository named `SourabDatta-Portfolio`.
2. Push your localized code to this repository.

## Deployment via GitHub Actions (Recommended)

1. Go to your repository on GitHub.
2. Navigate to **Settings > Pages**.
3. Under **Build and deployment**, set **Source** to "GitHub Actions".
4. Create a new file in your project at `.github/workflows/deploy.yml` with the following content:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: ["main"]

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4
      - name: Set up Node
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'npm'
      - name: Install dependencies
        run: npm install
      - name: Build
        run: npm run build
      - name: Setup Pages
        uses: actions/configure-pages@v4
      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: './dist'

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

## Manual Deployment

If you prefer `gh-pages` package:

1. Install the package:
   ```bash
   npm install gh-pages --save-dev
   ```

2. Add these scripts to your `package.json`:
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```

3. Run the deployment command:
   ```bash
   npm run deploy
   ```

Your site will be live at `https://<your-username>.github.io/SourabDatta-Portfolio/`.
