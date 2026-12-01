//API_KEY 5679cf0
// https://www.omdbapi.com/?apikey=${API_KEY}&s=${searchTerm}

const loading = document.getElementById("loading");
const API_KEY = "5679cf0";
const searchForm = document.querySelector("#searchForm");
const searchInput = document.querySelector("#searchInput");
const moviesGrid = document.querySelector("#moviesGrid");
const resultsInfo = document.querySelector("#resultsInfo");
const sortSelect = document.querySelector("#sortSelect");

let currentMovies = []; //whatever's in this array in going to be changing. It's like an empty projector. Put the movie in and it plays.

//Event listener
searchForm.addEventListener("submit", (e) => {
  e.preventDefault(); //preventing the automatic refresh.
  const searchTerm = searchInput.value.trim(); //this is whatever's typed into the input. .trim ignores if the user accidentally types a space before/after the search term. It trims it down to the text typed.
  if (searchTerm) {
    fetchMovies(searchTerm); //at the end, a new function is called and we pass in the variable.
  }
});

// Fetch movies from API
async function fetchMovies(searchTerm) {
  loading.style.display = "flex";

  moviesGrid.innerHTML = "";

  // two second delay
  // await new Promise(resolve => setTimeout(resolve, 2000));
  const res = await fetch(
    `https://www.omdbapi.com/?apikey=${API_KEY}&s=${searchTerm}`,
  );
  const data = await res.json();

  if (data.Response === "True") {
    currentMovies = data.Search;
    resultsInfo.textContent = `Showing: ${searchTerm}`;
    sortSelect.value = "default";
    displayMovies(currentMovies); // Display the movies
  } else {
    resultsInfo.textContent = `Showing: ${searchTerm}`;
    moviesGrid.innerHTML = "<p>No movies found.</p>";
    currentMovies = [];
  }
  //Then, once the API request finishes and you've displayed the results, hide the spinner:
  loading.style.display = "none";
}

//display movies
function displayMovies(movies) {
  //the "movies" doesn't have to say exactly that. It can be pretty much whatever.
  const movieResults = movies
    .map((movie) => {
      const poster = movie.Poster !== "N/A" ? movie.Poster : "";

      return `
  <div class="movie-card">  
      
      ${
        poster
          ? `<img class="movie-card__img"
            src='${poster}'
            alt='${movie.Title}'>`
          : `<div class="movie-card__poster-placeholder">
          </div>`
      }
 <h2 class="movie-card__title">${movie.Title}</h2>
          <p class="movie-card__year">${movie.Year}</p> 
        </div>
        `;
    })
    .join("");

  moviesGrid.innerHTML = movieResults;
}

//sorting feature

sortSelect.addEventListener("change", (e) => {
  sortMovies(e.target.value);
});

function sortMovies(sortType) {
  //this can be any variable you want, sorting, etc.
  let sortedMovies = [...currentMovies];
  //the spread operator is basically making a photocopy of currentMovies instead of scribbling on the original page. That way, when you switch it back to default, it shows the original untouched page.

  if (sortType === "a-z") {
    sortedMovies.sort((a, b) => a.Title.localeCompare(b.Title));
  } else if (sortType === "z-a") {
    sortedMovies.sort((a, b) => b.Title.localeCompare(a.Title));
  } else if (sortType === "newest") {
    sortedMovies.sort((a, b) => Number(b.Year) - Number(a.Year));
  } else if (sortType === "oldest") {
    sortedMovies.sort((a, b) => Number(a.Year) - Number(b.Year));
  }

  displayMovies(sortedMovies);
}

fetchMovies("Marvel");

//spinner/loading state
