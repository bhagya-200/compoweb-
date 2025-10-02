/*const API_KEY = "dcf62255";
const API_URL= "http://www.omdbapi.com/apikey.aspx?VERIFYKEY=52e7fdbb-bdeb-429c-a151-78f8837c3ef0";
const API_URL_SEARCH="http://www.omdbapi.com/?i=tt3896198&apikey=dcf62255";

var search_input = document.getElementById("search-input");
var card = document.getElementsByClassName("movie-cards")[0];

document.querySelector(".search").addEventListener("click", function () {
    console.log(search_input.value);
    const query = search_input.value.trim();
    if (query) {
        getMovies(API_URL_SEARCH + query);
    }
});

async function getMovies(url) {
    const resp = await fetch(url);
    const respData = await resp.json();
    console.log(respData);
    if (respData.Search) {
        showMovies(respData.Search);
    } else {
        card.innerHTML = "<h3>No results found</h3>";
    }
}

function showMovies(movies) {
    card.innerHTML = "";
    movies.forEach(async function (movie) {
        const movieData = await fetch(API_URL_DETAILS + movie.imdbID);
        const movieDataObj = await movieData.json();
        movie_display(movieDataObj);
    });
}

function movie_display(movie) {
    const movieEl = document.createElement("div");
    movieEl.classList.add("movie-card");

    movieEl.innerHTML = `
        <div class="card">
            <img src="${movie.Poster}" width="200px" height="300px" alt="${movie.Title}"/>
            <div class="movie-description">
                <span class="movie-title">Title:</span><span class="value">${movie.Title}</span><br>
                <span class="movie-title">IMDB Rating:</span><span class="value">${movie.imdbRating}</span><br>
                <span class="movie-title">Director:</span><span class="value">${movie.Director}</span><br>
                <span class="movie-title">Released:</span><span class="value">${movie.Released}</span><br>
                <span class="movie-title">Genre:</span><span class="value">${movie.Genre}</span>
            </div>
        </div>
    `;

    card.appendChild(movieEl);
}*/
async function searchMovie() {
    const movieName = document.getElementById("movieInput").value;
    const resultDiv = document.getElementById("movieResult");

    if (movieName.trim() === "") {
        resultDiv.innerHTML = "<p>Please enter a movie name.</p>";
        return;
    }

    const apiKey = "dcf62255";  // ✅ Your OMDb API key
    const url = `https://www.omdbapi.com/?t=${movieName}&apikey=${apiKey}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.Response === "True") {
            resultDiv.innerHTML = `
                <h3>${data.Title} (${data.Year})</h3>
                <img src="${data.Poster}" alt="Poster" width="200"><br>
                <p><strong>Genre:</strong> ${data.Genre}</p>
                <p><strong>Director:</strong> ${data.Director}</p>
                <p><strong>Actors:</strong> ${data.Actors}</p>
                <p><strong>Plot:</strong> ${data.Plot}</p>
                <p><strong>IMDB Rating:</strong> ${data.imdbRating}</p>
            `;
        } else {
            resultDiv.innerHTML = `<p>Movie not found!</p>`;
        }
    } catch (error) {
        resultDiv.innerHTML = `<p>Error fetching data.</p>`;
        console.error(error);
    }
}
