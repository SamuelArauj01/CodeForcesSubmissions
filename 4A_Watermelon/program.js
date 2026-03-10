"use strict";

const input = require('fs').readFileSync('4A_Watermelon/input.txt', 'utf8');
const lines = input.trim().split(/\r?\n/);

const n = Number(lines[0]);

if( n % 2 === 0 && n > 2){
    console.log('YES');
} else {
    console.log('NO');
}