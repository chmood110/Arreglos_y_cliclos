let frutas = [
    "manzana",
    "pera",
    "manzana",
    "uva",
    "pera",
    "manzana"
];

let conteoFrutas = {};

for (let i = 0; i < frutas.length; i++) {
    let fruta = frutas[i];

    if (conteoFrutas[fruta]) {
        conteoFrutas[fruta]++;
    } else {
        conteoFrutas[fruta] = 1;
    }
}

console.log(conteoFrutas);
