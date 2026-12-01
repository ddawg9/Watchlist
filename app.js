
// Get the HTML elements
const form = document.querySelector("#search-form");
const search = document.querySelector("#search");
const results = document.querySelector("#results");

// Load the saved watchlist from localStorage
let watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];

// Save the watchlist to localStorage
function saveWatchlist() 
{
    localStorage.setItem("watchlist", JSON.stringify(watchlist));
}

// Load saved shows and display them in their categories
function loadWatchlist() {
    watchlist.forEach((show) => {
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
        });

        li.append(moveCategory, moveButton, removeButton);

        // Put the show in its saved category
        document.querySelector(`#${show.category}`).append(li);
    });
}

// Search for TV shows using the TVmaze API
async function searchShows(name) {

    results.textContent = "Loading...";

    try {

        const response = await fetch(
            `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(name)}`
        );

        if (!response.ok) 
            throw new Error("Could not load shows");
        
        const data = await response.json();

        results.innerHTML = "";

        // Check if there are no results
        if (data.length === 0) 
        {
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
            rating.textContent = "Rating: " + (show.rating.average ?? "N/A");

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

            // Check if the show is already in the watchlist
            if (document.querySelector(`[data-show-id="${show.id}"]`)) 
            {
                addButton.textContent = "Already Added";
                addButton.disabled = true;
            }

            // Add the show to the selected category
            addButton.addEventListener("click", () => {

                const existingShow = document.querySelector(
                    `[data-show-id="${show.id}"]`
                );

                // Prevent duplicate shows
                if (existingShow) {
                    addButton.textContent = "Already Added";
                    addButton.disabled = true;
                    return;
                }

                // Find the selected category
                const selectedCategory = document.querySelector(
                    `#${category.value}`
                );

                // Create an object containing the show's information
                const savedShow = {
                    id: show.id,
                    name: show.name,
                    rating: show.rating.average,
                    image: show.image ? show.image.medium : null,
                    category: category.value
                };

                // Add the show to our watchlist array
                watchlist.push(savedShow);

                // Save the updated watchlist
                saveWatchlist();

                // Copy the show
                const watchlistItem = li.cloneNode(true);

                // Give the show a unique ID
                watchlistItem.dataset.showId = show.id;

                // Remove the original dropdown and Add button
                watchlistItem.querySelector("select").remove();
                watchlistItem.querySelector("button").remove();

                // Create Move category dropdown
                const moveCategory = document.createElement("select");

                moveCategory.innerHTML = `
                    <option value="want-to-watch">Want to Watch</option>
                    <option value="ongoing">Ongoing</option>
                    <option value="completed">Completed</option>
                `;

                // Create Move button
                const moveButton = document.createElement("button");
                moveButton.textContent = "Move";

                // Move show to another category
                moveButton.addEventListener("click", () => {
                    const newCategory = document.querySelector(
                        `#${moveCategory.value}`
                    );

                // Update the show's category in our array
                const savedShow = watchlist.find(
                    (show) => show.id === Number(watchlistItem.dataset.showId)
                );

                if (savedShow) 
                    savedShow.category = moveCategory.value;   

                // Move the show on the page
                newCategory.append(watchlistItem);

                // Save the updated watchlist
                saveWatchlist();
                });

                // Create Remove button
                const removeButton = document.createElement("button");
                removeButton.textContent = "Remove";
                removeButton.className = "remove-button";

                // Remove the show
                removeButton.addEventListener("click", () => {
                    // Remove the show from the page
                    watchlistItem.remove();

                    // Remove the show from our watchlist array
                    watchlist = watchlist.filter(
                        (show) => show.id !== Number(watchlistItem.dataset.showId)
                    );

                    // Save the updated watchlist
                    saveWatchlist();

                    // Re-enable the Add button
                    addButton.textContent = "Add to Watchlist";
                    addButton.disabled = false;
                });

                // Add controls to the show
                watchlistItem.append(
                    moveCategory,
                    moveButton,
                    removeButton
                );

                // Add show to the selected category
                selectedCategory.append(watchlistItem);

                // Update original Add button
                addButton.textContent = "Added!";
                addButton.disabled = true;

            });

            // Add elements to the search result
            li.append(title, rating, category, addButton);

            // Add show poster if available
            if (show.image) {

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

loadWatchlist();