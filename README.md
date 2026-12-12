# My Watchlist

## Project Information

- **Course:** COSC 219 – Client-side Web Systems
- **Project:** Final Project (M4)
- **Developer:** Sam Scanland-Hogg
- **Repository:** https://github.com/ddawg9/Watchlist
- **Live Application:** https://ddawg9.github.io/Watchlist/index

## Description

My Watchlist is a client-side web application that allows users to search for television shows and organize them into different categories.

Users can keep track of shows they want to watch, are currently watching, or have completed. The application retrieves live television show information from the TVmaze API and saves the user's watchlist locally in their browser.

## Features

- Search for television shows using the TVmaze API.
- Display show titles, ratings, and posters.
- Add shows to a personal watchlist.
- Organize shows into three categories:
  - Want to Watch
  - Ongoing
  - Completed
- Move shows between categories.
- Remove shows from the watchlist.
- Prevent duplicate shows from being added.
- Save the watchlist using localStorage.
- Restore saved shows when the page is refreshed.
- Display loading, empty, and error messages.
- Responsive layout for desktop and mobile screens.
- Keyboard-operable buttons, inputs, and dropdowns.

## Technologies Used

- **HTML5:** Application structure and semantic elements.
- **CSS3:** Styling, Flexbox layout, responsive design, and focus indicators.
- **JavaScript:** API requests, DOM manipulation, event handling, and application functionality.
- **TVmaze API:** Live television show information.
- **localStorage:** Persistent browser storage.
- **GitHub Pages:** Application hosting.

## API

The application uses the public TVmaze API.

**Documentation:** https://www.tvmaze.com/api

**Search endpoint:**

`https://api.tvmaze.com/search/shows?q=SHOW_NAME`

The application uses JavaScript's `fetch()` function to retrieve television show information. The results are processed and displayed dynamically.

No API key or additional setup is required.

## Running the Application

### Online

Visit the deployed application:

https://ddawg9.github.io/Watchlist/index

### Locally

1. Clone or download the GitHub repository.
2. Open the project folder in a code editor.
3. Open `index.html` using a local development server such as VS Code Live Server.
4. Open the application in a web browser.
5. Search for a television show to begin using the watchlist.

An internet connection is required to retrieve live information from the TVmaze API.

## Data Persistence

The application uses browser localStorage to save the user's watchlist.

Each saved show contains:
- Show ID
- Show name
- Rating
- Poster image
- Watchlist category

Saved shows remain available after refreshing or reopening the application in the same browser.

The application also checks saved data when loading and handles invalid or corrupted stored data.

## Design Note

Flexbox was chosen to display television show cards in horizontal lists on larger screens and allow them to wrap on smaller screens. This provides a consistent layout that adapts to different screen sizes without requiring a separate mobile page. localStorage was chosen over sessionStorage because users should be able to keep their watchlist between browser visits. A server-side database was not used because the project requirements specify a client-side application without a backend.

## Accessibility Statement

The application uses semantic HTML elements, labelled form controls, keyboard-operable buttons and dropdowns, visible keyboard focus indicators, and alternative text for show posters. Responsive styling supports smaller screens. Keyboard navigation and the application layout should be tested at different screen sizes. A formal accessibility audit has not yet been documented, and any remaining accessibility limitations should be reported after testing.

## Security

- Uses `textContent` when displaying API-provided text.
- Uses `encodeURIComponent()` when constructing API search requests.
- Checks the HTTP response status before processing data.
- Does not require user accounts or passwords.
- Does not contain secret API keys.
- Uses HTTPS for the deployed application and API requests.

## AI Statement

AI tools were used for debugging and google helped provide information when stuck.

## Division of Work

This project was completed individually.

Responsibilities included:
- HTML structure and page content.
- CSS styling and responsive layout.
- JavaScript functionality and DOM manipulation.
- TVmaze API integration.
- localStorage implementation.
- Testing and documentation.

## Project Files

- `index.html` – Main application structure.
- `styles.css` – Application styling and responsive layout.
- `app.js` – API requests, watchlist functionality, and localStorage management.
- `README.md` – Project documentation.

## Credits

- TVmaze for providing the public television show API.
- GitHub Pages for hosting the application.
