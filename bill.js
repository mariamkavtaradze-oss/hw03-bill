//ეს დავალება მე არ დამიწერია იმიტომ რომ “ვერ“ გავიგე.
const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const leftover = bill % friends;
const eachShare = (bill - leftover) / friends;
const isEvenFriends = friends % 2 === 0;
const canPay = wallet >= eachShare && bill > 0;
console.log("Bill:", bill);
console.log("Leftover:", leftover);
console.log("Each share:", eachShare);
console.log("Even friends:", isEvenFriends);
console.log("Can pay:", canPay);