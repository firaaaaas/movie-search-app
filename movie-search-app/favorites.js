
// DOM ELEMENTS


const moviesContainer = document.getElementById("moviesContainer");
const message = document.getElementById("message");
const initialMessage = document.getElementById("initialMessage");


// CREATE A FAVORITE CARD


function createFavoriteCard(movie) {
    const poster = movie.Poster && movie.Poster !== "N/A"
        ? movie.Poster
        : "https://placehold.co/600x900/27272a/ffffff?text=No+Poster";

    return `
        <div class="w-[300px] bg-zinc-800 rounded-2xl overflow-hidden shadow-lg hover:scale-[1.03] transition duration-300">

            <div class="h-[320px] overflow-hidden">
                <img
                    src="${poster}"
                    alt="${movie.Title} poster"
                    class="w-full h-full object-cover"
                    onerror="this.src='https://placehold.co/600x900/27272a/ffffff?text=No+Poster'"
                >
            </div>

            <div class="p-4 space-y-3">
                <h3 class="text-lg font-bold text-white truncate">
                    ${movie.Title}
                </h3>

                <div class="flex justify-between text-sm text-zinc-400">
                    <span>Year: <span class="text-white">${movie.Year}</span></span>
                    <span class="bg-red-600 px-2 py-1 rounded-md text-xs text-white capitalize">${movie.Type || "Movie"}</span>
                </div>

                <button
                    type="button"
                    data-remove="${movie.imdbID}"
                    class="w-full rounded-lg border border-red-500/40 bg-red-600 px-3 py-2 text-sm text-white transition hover:bg-red-700"
                >
                    ♥ Remove from favorites
                </button>
            </div>

        </div>
    `;
}


// DISPLAY FAVORITES

function displayFavorites() {
    const favorites = getFavorites();

    moviesContainer.innerHTML = "";

    if (favorites.length === 0) {
        message.textContent = "";
        initialMessage.classList.remove("hidden");
        return;
    }

    initialMessage.classList.add("hidden");

    favorites.forEach(movie => {
        moviesContainer.innerHTML += createFavoriteCard(movie);
    });
}



// REMOVE FAVORITES


moviesContainer.addEventListener("click", (event) => {
    const button = event.target.closest("[data-remove]");

    if (!button) return;

    const imdbID = button.dataset.remove;
    const movie = getFavorites().find(item => item.imdbID === imdbID);

    if (!movie) return;

    toggleFavorite(movie);
    displayFavorites();
});


// INITIALIZE PAGE
displayFavorites();
