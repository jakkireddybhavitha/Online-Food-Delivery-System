# Online Food Delivery System

A beginner-friendly web project using HTML, CSS, JavaScript and JSON.

## Project files
- `index.html` – webpage structure and Load Restaurants button.
- `style.css` – page styling.
- `script.js` – Fetch API, async/await, DOM manipulation and try...catch.
- `restaurants.json` – five sample restaurant records.

## Run the project
The Fetch API usually cannot read a local JSON file when index.html is opened directly using file://.

1. Open this folder in Visual Studio Code.
2. Start the page using the Live Server extension (right-click index.html and choose Open with Live Server).
3. Click Load Restaurants.
4. The five restaurant cards should appear on the page.

## Enable GitHub Pages
1. Open the repository Settings.
2. Select Pages.
3. Under Build and deployment, choose Deploy from a branch.
4. Select the main branch and / (root) folder, then save.
5. Open the published Pages URL and click Load Restaurants.

GitHub Pages serves the JSON file over HTTP, so the Fetch API can load it.
