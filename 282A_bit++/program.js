"use strict";

const input = require('fs').readFileSync('282A_bit++/input.txt', 'utf8');
const lines = input.trim().split(/\r?\n/);

let x = 0;
let n = Number(lines[0]);
let comando;

for(let i = 0; i < n; i++){

    let comando = lines[i + 1];
    if(comando == "++X" || comando == "X++"){
        x++;
    } else {
        x--;
    }
}

console.log(x);