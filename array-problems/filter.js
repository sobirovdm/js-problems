const movies = [
    {name: 'Avatar 3D', year: 2008, rating: 9},
    {name: 'Titanik 4D', year: 1997, rating: 7},
    {name: 'Forsaj 9 3D', year: 2020, rating: 4},
    {name: 'Avengers', year: 2012, rating: 6}
];

/*
// 1-usul for...of orqali:
const filteredMovies = [];

for (let movie of movies) {
    if (movie.year > 2010) {
        filteredMovies.push(movie);
    }
}
*/


/*
// 2-usul forEach() metodi orqali:
const filteredMovies = [];

movies.forEach(movie => {
    if (movie.year > 2010) {
        filteredMovies.push(movie);
    }
})
*/


// 3-usul filter() metodi orqali:
const filteredMovies = movies.filter(movie => movie.year > 2010);


console.log(filteredMovies);