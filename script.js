// ==========================
// OMDb API Key
// ==========================
const API_KEY = "YOUR_API_KEY";
const BASE_URL = "https://www.omdbapi.com/";

// ==========================
// Elements
// ==========================
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const movieContainer = document.getElementById("movieContainer");
const loading = document.getElementById("loading");

const modal = document.getElementById("movieModal");
const closeModal = document.getElementById("closeModal");

const modalPoster = document.getElementById("modalPoster");
const modalTitle = document.getElementById("modalTitle");
const modalYear = document.getElementById("modalYear");
const modalGenre = document.getElementById("modalGenre");
const modalRuntime = document.getElementById("modalRuntime");
const modalRating = document.getElementById("modalRating");
const modalPlot = document.getElementById("modalPlot");
const modalActors = document.getElementById("modalActors");

const favoriteBtn = document.getElementById("favoriteBtn");
const favoritesDiv = document.getElementById("favorites");

const themeBtn = document.getElementById("themeBtn");
const voiceBtn = document.getElementById("voiceBtn");

let currentMovie = null;

// ==========================
// Search Movie
// ==========================
async function searchMovie() {

    const movie = searchInput.value.trim();

    if (movie === "") {
        alert("Please enter a movie name.");
        return;
    }

    loading.classList.remove("hidden");
    movieContainer.innerHTML = "";

    try {

        const response = await fetch(
            `${BASE_URL}?apikey=${API_KEY}&s=${movie}`
        );

        const data = await response.json();

        loading.classList.add("hidden");

        if (data.Response === "False") {
            movieContainer.innerHTML =
                "<h2>No Movies Found</h2>";
            return;
        }

        displayMovies(data.Search);

    } catch (error) {

        loading.classList.add("hidden");

        movieContainer.innerHTML =
            "<h2>Something went wrong.</h2>";
    }

}

// ==========================
// Display Movies
// ==========================
function displayMovies(movies) {

    movieContainer.innerHTML = "";

    movies.forEach(movie => {

        const poster =
            movie.Poster === "N/A"
                ? "https://via.placeholder.com/300x450?text=No+Image"
                : movie.Poster;

        movieContainer.innerHTML += `

        <div class="movie-card">

            <img src="${poster}">

            <div class="movie-info">

                <h3>${movie.Title}</h3>

                <p>${movie.Year}</p>

                <button onclick="movieDetails('${movie.imdbID}')">

                    View Details

                </button>

            </div>

        </div>

        `;
    });

}

// ==========================
// Movie Details
// ==========================
async function movieDetails(id) {

    const response = await fetch(

        `${BASE_URL}?apikey=${API_KEY}&i=${id}&plot=full`

    );

    const data = await response.json();

    currentMovie = data;

    modal.style.display = "block";

    modalPoster.src =
        data.Poster === "N/A"
            ? "https://via.placeholder.com/300x450"
            : data.Poster;

    modalTitle.innerHTML = data.Title;
    modalYear.innerHTML = "Year : " + data.Year;
    modalGenre.innerHTML = "Genre : " + data.Genre;
    modalRuntime.innerHTML = "Runtime : " + data.Runtime;
    modalRating.innerHTML = "IMDb : ⭐ " + data.imdbRating;
    modalPlot.innerHTML = data.Plot;
    modalActors.innerHTML = "Actors : " + data.Actors;

}

// ==========================
// Close Modal
// ==========================
closeModal.onclick = () => {

    modal.style.display = "none";

};

window.onclick = (e) => {

    if (e.target == modal) {

        modal.style.display = "none";

    }

};

// ==========================
// Search Button
// ==========================
searchBtn.addEventListener("click", searchMovie);

// Enter Key
searchInput.addEventListener("keypress", function(e){

    if(e.key==="Enter"){

        searchMovie();

    }

});

// ==========================
// Favorites
// ==========================
favoriteBtn.addEventListener("click", () => {

    if(currentMovie==null) return;

    let favorites = JSON.parse(

        localStorage.getItem("favorites")

    ) || [];

    if(

        favorites.find(

            item=>item.imdbID===currentMovie.imdbID

        )

    ){

        alert("Already Added!");

        return;

    }

    favorites.push(currentMovie);

    localStorage.setItem(

        "favorites",

        JSON.stringify(favorites)

    );

    loadFavorites();

    alert("Added Successfully");

});

// ==========================
// Load Favorites
// ==========================
function loadFavorites(){

    favoritesDiv.innerHTML="";

    let favorites=JSON.parse(

        localStorage.getItem("favorites")

    ) || [];

    favorites.forEach(movie=>{

        favoritesDiv.innerHTML+=`

        <div class="movie-card">

            <img src="${movie.Poster}">

            <div class="movie-info">

                <h3>${movie.Title}</h3>

                <p>${movie.Year}</p>

            </div>

        </div>

        `;

    });

}

loadFavorites();

// ==========================
// Dark Mode
// ==========================
themeBtn.onclick=()=>{

    document.body.classList.toggle("light");

};

// ==========================
// Voice Search
// ==========================
if('webkitSpeechRecognition' in window){

const recognition=new webkitSpeechRecognition();

recognition.lang="en-US";

recognition.onresult=function(event){

searchInput.value=event.results[0][0].transcript;

searchMovie();

}

voiceBtn.onclick=()=>{

recognition.start();

}

}

// ==========================
// Load Default Movie
// ==========================
window.onload=()=>{

searchInput.value="Avengers";

searchMovie();

};
