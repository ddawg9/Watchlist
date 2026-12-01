
// Get the HTML elements
const form = document.querySelector("#search-form");
const search = document.querySelector("#search");
const results = document.querySelector("#results");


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
            if (document.querySelector(`[data-show-id="${show.id}"]`)) {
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

                    newCategory.append(watchlistItem);

                });

                // Create Remove button
                const removeButton = document.createElement("button");
                removeButton.textContent = "Remove";
                removeButton.className = "remove-button";

                // Remove the show
                removeButton.addEventListener("click", () => {

                    watchlistItem.remove();

                    // Allow the show to be added again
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
