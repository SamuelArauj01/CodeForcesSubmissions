"use strict";

// como deve ser no windows:
const input = require('fs').readFileSync('71A_aWayTooLongWords/input.txt', 'utf8');

//como funciona no codeForces:
/* const input = require('fs').readFileSync(0, 'utf8'); */
const lines = input.trim().split(/\r?\n/);

for(let i = 1 ; i < lines.length ; i++){

    if(lines[i].length <= 10){
        console.log(lines[i]);
    } else {
        let bigWord = lines[i].split("");
        let lengthWord = bigWord.length - 2
        console.log(`${bigWord[0]}${lengthWord}${bigWord[bigWord.length - 1]}`)
    }

}