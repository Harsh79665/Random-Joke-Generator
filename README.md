## Random Joke Generator

A clean, responsive random joke generator that fetches jokes from a public API and displays them in a modern card layout with subtle animations.

### Features

- **Random jokes from an API**: Uses the Official Joke API to fetch a new random joke.
- **No page reloads**: Generate a new joke by clicking a button; the page never refreshes.
- **Loading state**: Shows a subtle spinner and disables the button while fetching.
- **Error handling**: Displays a friendly error message if the request fails.
- **Responsive UI**: Looks good on both mobile and desktop with soft animations and a glassy card.

### Getting started

1. **Install dependencies (optional)**  
   A small `package.json` is included so you can serve the site with a simple static file server:

   ```bash
   npm install
   ```

2. **Run a local dev server**

   ```bash
   npm run start
   ```

   This uses a basic static server (via `npx serve`) to host the files.  
   Then open the URL printed in your terminal (typically `http://localhost:3000` or similar).

3. **Or open directly**  
   You can also double-click `index.html` to open it directly in your browser. Some browsers may restrict API calls from `file://` URLs; if that happens, use the local server method above.

### Tech stack

- **HTML / CSS / Vanilla JavaScript**
- **Official Joke API** for the joke data

