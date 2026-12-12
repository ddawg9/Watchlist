# My Watchlist

## Project Information

**Course:** COSC 219 – Client-side Web Systems  
**Project:** Final Project (M4)  
**Developer:** Sam Scanland Hogg  
**GitHub Repository:** https://github.com/ddawg9/Watchlist

## Live Application

[Open My Watchlist](https://ddawg9.github.io/Watchlist/index)

## Project Description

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
- Automatically restore saved shows when the page is refreshed.
- Display loading, empty, and error messages.
- Responsive layout for desktop and mobile screens.
- Keyboard navigation using standard browser controls.

## Technologies Used

- **HTML:** Provides the structure and semantic elements of the application.
- **CSS:** Handles styling, layout, responsive design, and keyboard focus indicators.
- **JavaScript:** Handles API requests, DOM manipulation, event handling, and application functionality.
- **TVmaze API:** Provides live television show information.
- **localStorage:** Stores the user's watchlist in the browser.
- **GitHub Pages:** Hosts the live application.

## API Information

The application uses the public TVmaze API.

API documentation: https://www.tvmaze.com/api

Search endpoint:

`https://api.tvmaze.com/search/shows?q=SHOW_NAME`

The application uses JavaScript's `fetch()` function to retrieve show information. Search results are processed and displayed dynamically.

No API key is required.

## Data Persistence

The application uses the browser's localStorage to save the watchlist.

Saved information includes:
- Show ID
- Show name
- Rating
- Poster image
- Watchlist category

The saved information remains available after refreshing or reopening the application in the same browser.

## Error Handling

The application includes basic error handling for API requests.

- Displays a loading message while searching.
- Displays a message when no shows are found.
- Checks the HTTP response status.
- Displays an error message if the API request fails.
- Handles invalid saved watchlist data when loading localStorage.

## Accessibility

Accessibility features include:

- Semantic HTML structure.
- Labels for form inputs.
- Keyboard-operable buttons, inputs, and dropdowns.
- Visible keyboard focus indicators.
- Responsive layouts for smaller screens.
- Descriptive alternative text for show posters.

## Security

- Uses `textContent` when displaying API-provided text.
- Uses `encodeURIComponent()` when constructing search requests.
- Checks API response status before processing data.
- Does not require passwords, accounts, or secret API keys.
- Stores watchlist information locally in the user's browser.

## Project Files

- `index.html` – Main application structure.
- `styles.css` – Application styling and responsive layout.
- `app.js` – API requests, watchlist functionality, and localStorage management.
- `README.md` – Project documentation.

## Running the Application Locally

1. Download or clone the repository.
2. Open the project folder.
3. Open `index.html` in a web browser.
4. Search for a television show and begin building your watchlist.

An internet connection is required to retrieve show information from the TVmaze API.

## Credits

- TVmaze for providing the public television show API.
- GitHub Pages for hosting the application.

