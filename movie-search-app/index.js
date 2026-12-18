
// DOM ELEMENTS

const searchForm = document.getElementById("searchForm");
const newMovie = document.getElementById("newMovie");
const searchButton = document.getElementById("search");
const message = document.getElementById("message");
const moviesContainer = document.getElementById("moviesContainer");
const initialMessage = document.getElementById("initialMessage");


// FETCH MOVIES FROM THE API

async function getData(movieName) {
    const url = `https://www.omdbapi.com/?apikey=f0a4a76a&s=${encodeURIComponent(movieName)}`;
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Unable to connect to the movie service. Please try again.");
    }

    const data = await response.json();

    if (data.Response === "False") {
        throw new Error(data.Error || "No movies found.");
    }

    return data.Search ?? [];
}

// CREATE A MOVIE CARD

function createCard(movie) {
    const saved = isFavorite(movie.imdbID);
    const poster = movie.Poster && movie.Poster !== "N/A" ? movie.Poster : "https://placehold.co/600x900/27272a/ffffff?text=No+Poster";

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
                    <span>
                        Year: <span class="text-white">${movie.Year}</span>
                    </span>

                    <span class="bg-red-600 px-2 py-1 rounded-md text-xs text-white capitalize">
                        ${movie.Type || "Movie"}
                    </span>
                </div>

                <button
                    type="button"
                    data-favorite="${movie.imdbID}"
                    class="w-full rounded-lg border border-red-500/40 px-3 py-2 text-sm transition hover:bg-red-600 ${saved ? "bg-red-600 text-white" : "text-red-300"}"
                >
                    ${saved ? "♥ Saved" : "♡ Add to favorites"}
                </button>
            </div>

        </div>
    `;
}



// DISPLAY MOVIES

function displayMovies(movies) {
    moviesContainer.innerHTML = "";

    if (movies.length === 0) {
        message.textContent = "No movies found. Try another title.";
        initialMessage.classList.add("hidden");
        return;
    }

    movies.forEach(movie => {
        moviesContainer.innerHTML += createCard(movie);
    });

    initialMessage.classList.add("hidden");
}


// HANDLE FAVORITE BUTTONS

moviesContainer.addEventListener("click", (event) => {
    const button = event.target.closest("[data-favorite]");

    if (!button) return;

    const imdbID = button.dataset.favorite;
    const movie = currentMovies.find(item => item.imdbID === imdbID);

    if (!movie) return;

    toggleFavorite(movie);
    displayMovies(currentMovies);
});

let currentMovies = [];



// HANDLE SEARCH

async function handleSearch(event) {
    event.preventDefault();

    const movieName = newMovie.value.trim();

    if (!movieName) {
        moviesContainer.innerHTML = "";
        message.textContent = "Please enter a movie name first.";
        initialMessage.classList.remove("hidden");
        newMovie.focus();
        return;
    }


    searchButton.disabled = true;
    searchButton.textContent = "Searching...";
    message.textContent = "Loading movies...";
    moviesContainer.innerHTML = "";
    initialMessage.classList.add("hidden");

    try {
        currentMovies = await getData(movieName);
        message.textContent = "";
        displayMovies(currentMovies);
        newMovie.value = "";
    } catch (error) {
        moviesContainer.innerHTML = "";
        message.textContent = error.message;
        initialMessage.classList.remove("hidden");
    } finally {
        searchButton.disabled = false;
        searchButton.textContent = "Search";
    }
}


// EVENT LISTENERS

searchForm.addEventListener("submit", handleSearch);
