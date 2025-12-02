/* // Oefening 1

const daysOfTheWeek = ["maandag", "dinsdag", "woensdag", "donderdag", "vrijdag", "zaterdag", "zondag"]
console.log(daysOfTheWeek);

// Oefening 2

let fruits = ['Apples', 'Pear', 'Orange'];

// push a new value into the "copy"
let shoppingCart = fruits;
shoppingCart.push('Banana');

// what's in fruits?
// alert(fruits.length); // ?

// Oefening 3

const matrix = [
    [ 2, 4, 1],
    [ 8, 0, 3]
]

function getNumber(column, row) {
    return matrix[1][3]
}

// Oefening 4

const numbers = [1, 2, 3, 4, 5];

function getNumbersFromArray() {
    for (const number of numbers) {
    console.log(number)
    }
}
getNumbersFromArray();

const string = "hello"

function getCharactersFromString() {
    for (const char of string) {
    console.log(char)
}
}
getCharactersFromString();

const colors = ['red', 'blue', 'green', 'yellow'];

function getColorsWithIndexNumber() {
    colors.forEach((color, index) => {
        console.log(color, index)
    });
}
getColorsWithIndexNumber()

// Oefening 5

const woorden = [
  'mal',
  'snurkduif',
  'bromvlieg',
  'snottebel',
  'knotsgek',
  'pindakaas',
  'fluitketel',
  'smurfenmuts',
];

const joinWoorden = woorden.join('-')
const woordenMetB = woorden.some(woorden => woorden.toLowerCase().startsWith('b'))
const addHello = woorden.unshift('Hello')
const hasTwoLetters = woorden.every(woorden => woorden.length > 2);
const thirdPlace = woorden.at(3)
const noLongerThanFour = woorden.filter(woorden => woorden.length < 4)

console.log(joinWoorden);
console.log(woordenMetB);
console.log(addHello, woorden);
console.log(hasTwoLetters);
console.log(thirdPlace);
console.log(noLongerThanFour);
*/

// Oefening 6

//const willekeurigeGetallen = [23, 7, 45, 12, 87, 3, 56, 19, 34, 91];
//const noHigherThanTen = willekeurigeGetallen.filter(numbers => numbers < 10);
//const removeLastNumber = willekeurigeGetallen.pop();
//const removeFirstNumber = willekeurigeGetallen.shift()
//const addNumber = willekeurigeGetallen.push(5)
//const isSmallerThanTwenty = willekeurigeGetallen.every(number => number < 20)
//const numbersToString = willekeurigeGetallen.join(' ')
//const numbersSum = willekeurigeGetallen.reduce((previousValue, currentValue) => previousValue + currentValue, 0)
//const numbersDoubled = willekeurigeGetallen.map(function (numbers) {return numbers * 2})
//const isBiggerThanThirty = willekeurigeGetallen.some((number) => number > 30)

//console.log(noHigherThanTen);
//console.log(removeLastNumber, willekeurigeGetallen);
//console.log(removeFirstNumber, willekeurigeGetallen);
//console.log(addNumber, willekeurigeGetallen);
//console.log(isSmallerThanTwenty);
//console.log(numbersToString)
//console.log(numbersSum);
//console.log(numbersDoubled);
//console.log(isBiggerThanThirty)

// oefening 7

/*const willekeurigeNamenArray = [
  ['Alice', 'Bob', 'Charlie'],
  ['David', 'Eva', 'Frank'],
  ['Grace', 'Hank', 'Ivy'],
  ['Jack', 'Kelly', 'Liam']
];*/

/*willekeurigeNamenArray.forEach(function (subArray) {
    subArray.shift()
});*/
/*willekeurigeNamenArray.forEach(function (subArray) {
    subArray.pop()
})*/

//console.log(willekeurigeNamenArray.flat())
//console.log(willekeurigeNamenArray)

// oefening 9

let woordenArray = ['appel', 'peer', 'kiwi', 'banaan'];

function langsteWoord() {
    let langste = "";
    for (let i = 0; i < woordenArray.length; i++) {
        if (
            typeof woordenArray[i] === "string" &&
            woordenArray[i].length > langste.length
        ) {
            langste = woordenArray[i];
        }
    }
    return langste;
}

console.log(langsteWoord());

// oefening 10

let willekeurigeGetallen = [3, 8, 15, 6, 10, 7];

function filterEvenGetallen() {
    const gelijkeGetallen = willekeurigeGetallen.filter(function(number) {
        return number % 2 === 0;
    })
    console.log(gelijkeGetallen)
}

filterEvenGetallen()

// oefening 11

let objectenArray = [
  { naam: 'Anna', leeftijd: 30 },
  { naam: 'Bob', leeftijd: 25 },
  { naam: 'Charlie', leeftijd: 35 },
];

function sorterenOpEigenschap(objecten, eigenschap) {
    const sortByName = objecten.sort((a, b) => a.naam.localeCompare(b.naam))
    .map(objecten => objecten[eigenschap])

    console.log(sortByName)    
}
sorterenOpEigenschap(objectenArray, 'naam')