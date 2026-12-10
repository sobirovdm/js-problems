// 1-masala: Arraydagi raqamlarni kvadratga oshirish
const numbers = [2,3,4,5];

/*
// 1-usul forEach() orqali:
const mapNumbers = [];

numbers.forEach(number => mapNumbers.push(number ** 2));
*/

// 2-usul map() orqali:
const mapNumbers = numbers.map(number => number ** 2);

console.log(mapNumbers);


// 2-masala: Kino reytinglarini 1 taga oshirish
const movies = [
    {name: 'Avatar 3D', year: 2008, rating: 9},
    {name: 'Titanik 4D', year: 1997, rating: 7},
    {name: 'Forsaj 9 3D', year: 2020, rating: 4},
    {name: 'Avengers', year: 2012, rating: 6}
];

const mapMovies = movies.map(movie => {
    return { name: movie.name, year: movie.year, rating: movie.rating + 1};
});

console.log(mapMovies);