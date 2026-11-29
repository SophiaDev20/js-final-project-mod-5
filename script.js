//API_KEY 5679cf0
// https://www.omdbapi.com/?apikey=${API_KEY}&s=${searchTerm}

const API_KEY = '5679cf0'
const searchForm = document.querySelector('#searchForm')
const searchInput = document.querySelector('#searchInput')
const moviesGrid = document.querySelector('#moviesGrid')
const resultsInfo = document.querySelector('#resultsInfo')
const sortSelect = document.querySelector('#sortSelect')

let currentMovies = [] //whatever's in this array in going to be changing. It's like an empty projector. Put the movie in and it plays. 

//Evemt listener
searchForm.addEventListener('submit', (e) => {
  e.preventDefault() 
  const searchTerm = searchInput.value.trim() //this is whatever's typed into the input. .trim ignores if the user accidentally types a space before/after the search term. It trims it down to the text typed. 
  if (searchTerm) {
    fetchMovies(searchTerm) //at the end, a new functio is called and we pass in the variable. 
  }
})

// Fetch movies from API
async function fetchMovies(searchTerm) { //function doesn't have to be main. Can be explicit to help understand it. Pass in a variable, it actually doesn't have to be the exact same. It could be term This is making more sense!! :)
  //showSkeletons() //showing the skeleton loading state?

  const res = await fetch (`https://www.omdbapi.com/?apikey=${API_KEY}&s=${searchTerm}`)
  const data = await res.json()

  if (data.Response === 'True') {
    currentMovies = data.Search; 
    resultsInfo.textContent = `Showing: ${searchTerm}`
    sortSelect.value = 'default'
    displayMovies(currentMovies) //always call the next function inside the current function we're in. So in fetchMovies, we're going to call displayMovies and pass in currentMovies
  }
  else { //if there are no results, use else
    resultsInfo.textContext = 'Showing: ${searchTerm}'
    moviesGrid.innerHTML = '<p>No movies found.</p>'
    currentMovies = []
  }
  
}


//display movies
function displayMovies(movies) { //the "movies" doesn't have to say exactly that. It can be pretty much whatever. 
  const movieResults = movies.map((movie) => {
  const poster = movie.Poster !== 'N/A' ? movie.Poster : ''

  return `
  <div class="movie-card">        
      ${poster ? `<img class="movie-card__img"
            src='${poster}'
            alt='${movie.Title}'>` : 
      `<div class="movie-card__poster-placeholder">
          <h2 class="movie-card__title">${movie.Title}</h2>
          <p class="movie-card__year">${movie.Year}</p>
          </div>`}
        </div>`
        
}).join('')

  moviesGrid.innerHTML = movieResults;
}

//sorting feature

sortSelect.addEventListener('change', (e) => {
  sortMovies(e.target.value)
})

function sortMovies(sortType) { //this can be any variable you want, sorting, etc. 
  let sortedMovies = [...currentMovies];
  //the spread operator is basically making a photocopy of currentMovies instead of scribbling on the original page. That way, when you switch it back to default, it shows the original untouched page. 

if (sortType === 'a-z') {
  sortedMovies.sort((a, b) => a.Title.localeCompare(b.Title))
}
else if (sortType === 'z-a') {
  sortedMovies.sort((a, b) => b.Title.localeCompare(a.Title))
}
else if (sortType === 'newest') {
  sortedMovies.sort((a, b) => Number(b.Year) - Number(a.Year))
}
else if (sortType === 'oldest') {
  sortedMovies.sort((a, b) => Number(a.Year) - Number(b.Year))
}


displayMovies(sortedMovies)
}


//spinner/loading state

fetchMovies('Star Wars')

 



  



//function movieHTML(movie) {
  //return <div class="movie-card">        
    //  ${poster} ? <img class="movie-card__img"
      //      src="${poster}"
        //    alt="${movie.Title}"> : <div class="movie-card__poster-placeholder">
         // <h2 class="movie-card__title">${movie.Title}</h2>
         // <p class="movie-card__year">${movie.Year}</p>
        //</div>

