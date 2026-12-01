
// Get the HTML elements
const form = document.querySelector("#search-form");
const search = document.querySelector("#search");
const results = document.querySelector("#results");

// Available watchlist categories
const categories = ["want-to-watch", "ongoing", "completed"];

// Load the saved watchlist from localStorage
let watchlist = [];

try {
    const savedWatchlist = JSON.parse(
        localStorage.getItem("watchlist")
    );

    if (Array.isArray(savedWatchlist)) {
        watchlist = savedWatchlist
            .filter((show) => show && show.id != null && show.name)
            .map((show) => ({
                id: Number(show.id),
                name: show.name,
                rating: show.rating ?? null,
                image: show.image || null,
                category: categories.includes(show.category)
                    ? show.category
                    : "want-to-watch"
            }));
    }
} catch (error) {
    console.error("Could not load saved watchlist:", error);
}

// Save the watchlist to localStorage
function saveWatchlist() {
    localStorage.setItem("watchlist", JSON.stringify(watchlist));
}

// Check whether a show is already saved
function isInWatchlist(id) {
    return watchlist.some((show) => show.id === Number(id));
}

// Update all matching Add buttons in search results
function updateAddButtons(id) {
    const buttons = results.querySelectorAll(
        `button[data-show-id="${id}"]`
    );

    buttons.forEach((button) => {
        if (isInWatchlist(id)) {
            button.textContent = "Already Added";
            button.disabled = true;
        } else {
            button.textContent = "Add to Watchlist";
            button.disabled = false;
        }
    });
}

// Create a watchlist card
function createWatchlistItem(show) {
    const li = document.createElement("li");
    li.dataset.showId = show.id;

    // Create the show title
    const title = document.createElement("h3");
    title.textContent = show.name;

    // Create the rating
    const rating = document.createElement("p");
    rating.textContent = "Rating: " + (show.rating ?? "N/A");

    li.append(title, rating);

    // Add the poster if one exists
    if (show.image) {
        const poster = document.createElement("img");
        poster.src = show.image;
        poster.alt = show.name + " poster";
        li.prepend(poster);
    }

    // Create the category dropdown
    const moveCategory = document.createElement("select");

    moveCategory.innerHTML = `
        <option value="want-to-watch">Want to Watch</option>
        <option value="ongoing">Ongoing</option>
        <option value="completed">Completed</option>
    `;

    moveCategory.value = show.category;

    // Create the Move button
    const moveButton = document.createElement("button");
    moveButton.textContent = "Move";

    moveButton.addEventListener("click", () => {
        show.category = moveCategory.value;

        document.querySelector(`#${show.category}`).append(li);

        saveWatchlist();
    });

    // Create the Remove button
    const removeButton = document.createElement("button");
    removeButton.textContent = "Remove";
    removeButton.className = "remove-button";

    removeButton.addEventListener("click", () => {
        li.remove();

        watchlist = watchlist.filter(
            (item) => item.id !== show.id
        );

        saveWatchlist();

        // Update every matching Add button
        updateAddButtons(show.id);
    });

    li.append(moveCategory, moveButton, removeButton);

    return li;
}

// Load saved shows and display them in their categories
function loadWatchlist() {
    watchlist.forEach((show) => {
        const category = document.querySelector(`#${show.category}`);
        const li = createWatchlistItem(show);

        category.append(li);
    });
}

// Search for TV shows using the TVmaze API
async function searchShows(name) {
    results.textContent = "Loading...";

    try {
        const response = await fetch(
            `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(name)}`
        );

        if (!response.ok) {
            throw new Error("Could not load shows");
        }

        const data = await response.json();

        results.innerHTML = "";

        // Check if there are no results
        if (data.length === 0) {
            results.textContent = "No shows found.";
            return;
        }

        // Display each search result
        data.forEach((item) => {
            const show = item.show;
            const li = document.createElement("li");

            // Create show title
            const title = document.createElement("h3");
            title.textContent = show.name;

            // Create show rating
            const rating = document.createElement("p");
            rating.textContent = "Rating: " + (show.rating?.average ?? "N/A");

            // Create category dropdown
            const category = document.createElement("select");

            category.innerHTML = `
                <option value="want-to-watch">Want to Watch</option>
                <option value="ongoing">Ongoing</option>
                <option value="completed">Completed</option>
            `;

            // Create Add button
            const addButton = document.createElement("button");
            addButton.textContent = "Add to Watchlist";
            addButton.dataset.showId = show.id;

            // Check if the show is already saved
            if (isInWatchlist(show.id)) {
                addButton.textContent = "Already Added";
                addButton.disabled = true;
            }

            // Add the show to the selected category
            addButton.addEventListener("click", () => {
                if (isInWatchlist(show.id)) {
                    updateAddButtons(show.id);
                    return;
                }

                // Create an object containing the show's information
                const savedShow = {
                    id: show.id,
                    name: show.name,
                    rating: show.rating?.average ?? null,
                    image: show.image?.medium ?? null,
                    category: category.value
                };

                // Add the show to our watchlist array
                watchlist.push(savedShow);

                // Save the updated watchlist
                saveWatchlist();

                // Create and display the watchlist card
                const watchlistItem = createWatchlistItem(savedShow);

                document.querySelector(`#${savedShow.category}`)
                    .append(watchlistItem);

                // Update all matching Add buttons
                updateAddButtons(show.id);
            });

            // Add elements to the search result
            li.append(title, rating, category, addButton);

            // Add show poster if available
            if (show.image?.medium) {
                const poster = document.createElement("img");
                poster.src = show.image.medium;
                poster.alt = show.name + " poster";
                li.prepend(poster);
            }

            // Display search result
            results.append(li);
        });

    } catch (error) {
        results.textContent = "Something went wrong. Please try again.";
        console.error(error);
    }
}

// Listen for search form submissions
form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = search.value.trim();

    if (name !== "") {
        searchShows(name);
    }
});

// Display saved shows when the page loads
loadWatchlist();
