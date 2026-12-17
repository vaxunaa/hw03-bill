// bill.js - split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;
const bill = Number(billText);
const leftover = bill % friends;
// work out each share here
const share = (bill - leftover) / friends;
const isEven = friends % 2 === 0;
const canPay = wallet >= share && bill > 0;
console.log(share);
console.log(isEven);
console.log(canPay);
console.log(leftover);
// Number("ten") gives NaN, because "ten" is a word, not digits,
// so it can't be turned into a number.
console.log(Number("ten"));