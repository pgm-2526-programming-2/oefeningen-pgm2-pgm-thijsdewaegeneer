// oefening 1.1

const auto = {
    merk: "Toyota",
    model: "Camry",
    jaar: 2022,
    kleur: "blauw"
}

auto.kleur = "rood"
console.log(auto);

// oefening 1.2
function showModel() {
    return auto.merk
}
console.log(showModel());

// oefening 1.3
auto.brandstof = "benzine"
console.log(auto)

// oefening 1.4
delete auto.jaar
console.log(auto)

// oefening 2
const persoon = {
    naam: "Anna",
    leeftijd: 30,
    adres: {
        straat: "Hoofdstraat",
        nummer: 123,
        stad: "Stadsville"
    }
}

// oefening 2.1
function showaddress() {
    return persoon.adres.straat
}
console.log(showaddress());

// oefening 2.2
persoon.telefoon = 1474321189;
console.log(persoon);

// oefening 2.3
const extraInfo = {
    hobby: "lezen",
    favorieteKleur: "groen",
    beroep: "programmeur"
}

function mergeObjects() {
    const a = persoon
    const b = extraInfo

    const mergedObject = Object.assign({}, a, b)
    console.log(mergedObject)
}
mergeObjects()

// oefening 3
const objectA = { a: 1, b: 2, c: 3 };
const objectB = { a: 1, b: 2, c: 3 };

function zijnObjectenIdentiek(obj1, obj2) {
    return JSON.stringify(objectA) === JSON.stringify(objectB)
}

console.log(zijnObjectenIdentiek(objectA, objectB)); // true

// oefening 4
const shoppingCart = {
  item1: { name: "Product 1", price: 20 },
  item2: { name: "Product 2", price: 30 },
  item3: { name: "Product 3", price: 15 },
};

// Gebruik Object.keys() om de namen van de items weer te geven
const itemNames = Object.keys(shoppingCart).map(key => shoppingCart[key].name)
console.log("Namen van items:", itemNames);

// Gebruik Object.values() om de prijzen van de items weer te geven
const itemPrices = // vul hier aan
console.log("Prijzen van items:", itemPrices);

// Gebruik Object.entries() om zowel de namen als prijzen van de items weer te geven
const itemEntries = // vul hier aan
console.log("Namen en prijzen van items:", itemEntries);