"use strict";

const input = require('fs').readFileSync('231A_Team/input.txt', 'utf8');
const lines = input.trim().split(/\r?\n/);

let ansCorrect = 0;

for(let i = 1; i <= lines.length - 1; i++){

    let answer = lines[i].split(' ');

    let ansP = Number(answer[0]);
    let ansV = Number(answer[1]);
    let ansT = Number(answer[2]);

    if ( (ansP + ansV + ansT) >=2 ){
        ansCorrect += 1
    }
}
console.log(ansCorrect);