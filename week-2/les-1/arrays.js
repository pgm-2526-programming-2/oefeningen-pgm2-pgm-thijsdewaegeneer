// Standaard array
const games = [
    "Super Mario Bros",
    "Zelda",
    "N+ Game",
    "Pokémon"
];

const favoriteGames = [{
    name: "Super Mario Bros",
    releaseYear: 1980
},
{
    name: "Zelda",
    releaseYear: 1985
},
{
    name: "N+ Game",
    releaseYear: 2004
}];

// Eigenschap om lengte van array 'favoriteGames' op te vragen
const amountOfFavGames = favoriteGames.length; 

games.length = 3;
const topThree = games;
games.length = 4; // 1 empty item

// Klasse of Class
const altGames = new Array();
Array.isArray(games); // Geeft "true" weer

const secondGame = games[1]; // Eerste item weergeven uit array
const altSecondGame = games.at(-1); // = games[length -1]

console.log(games)

const students = ["Nick", "Mert", "Yens"];
const people = ["Nick", "Mert", "Yens"];

console.log(students === people);

function areArrayEqual(arrOne, arrTwo) {
    if (arrOne.length !== arrTwo.length) {
        return false
    }

    return JSON.stringify(arrOne) === JSON.stringify(arrTwo)
}

console.log(areArrayEqual(students, people))