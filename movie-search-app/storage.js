
// FAVORITES STORAGE


const FAVORITES_KEY = "moviespot-favorites";

function getFavorites() {
    return JSON.parse(localStorage.getItem(FAVORITES_KEY)) || [];
}

function saveFavorites(favorites) {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
}

function isFavorite(imdbID) {
    return getFavorites().some(movie => movie.imdbID === imdbID);
}

function toggleFavorite(movie) {
    const favorites = getFavorites();
    const exists = favorites.some(item => item.imdbID === movie.imdbID);

    const updatedFavorites = exists ? favorites.filter(item => item.imdbID !== movie.imdbID) : [...favorites, movie];

    saveFavorites(updatedFavorites);
    updateFavoritesCount();

    return !exists;
}

function updateFavoritesCount() {
    const count = document.getElementById("favoritesCount");

    if (count) {
        count.textContent = getFavorites().length;
    }
}

document.addEventListener("DOMContentLoaded", updateFavoritesCount);
