const regionNotation =  'btw';

const product = {
    price: 25,
    name: 'Gameboy',
    [regionNotation]: 21
}

product.color = "Red";
product.color = "Blue";
product[regionNotation] = 32;

const productMap = new Map();
productMap.set('price', 25);
productMap.set('name', 'gameboy');
productMap.set('Color', 'Red');
productMap.set('Color', 'Blue');
productMap.set(regionNotation, 20);

productMapLength = productMap.size;

console.log(product, productMap)