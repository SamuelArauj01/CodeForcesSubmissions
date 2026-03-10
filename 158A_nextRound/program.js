"use strict";

const input = require('fs').readFileSync('158A_nextRound/input.txt', 'utf8');
const lines = input.trim().split(/\r?\n/);

const parameters = lines[0].split(" ");
const players = Number(parameters[0]);
const minPoints = Number(parameters[1]);

const rounds = lines[1].split(" ").map(Number);

const scoreK = rounds[minPoints - 1];

let classificados = 0;

for(let i = 0; i < rounds.length; i++){
    if(rounds[i] >= scoreK && rounds[i] > 0){
        classificados++
    }
}
console.log(classificados);