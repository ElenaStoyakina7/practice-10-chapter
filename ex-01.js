let billAmount = Number.parseFloat(prompt("Сумма счета"));
let tipPercentage = Number.parseFloat(prompt("Процент чаевых"));
let numberOfPeople = Number.parseInt(prompt("Сколько человек"));



let tipAmount = 1000 * tipPercentage / 100;
let totalAmount = billAmount + tipAmount;
let perPersonAmount = totalAmount / numberOfPeople;

alert("Сумма счета: " + totalAmount);
alert("Процент чаевых: " + String(tipPercentage) + "%");
alert(`Сколько с человека: ${perPersonAmount}`);