let titleProject = prompt("Название проекта?");
console.log(titleProject);

const screensValue = prompt(
  "Какий тип экрана нужен? (шаблонные, с уникальным дизайном, с анимациями)",
);

if (screensValue == "шаблонные") {
  alert("Принято");
} else if (screensValue == "с уникальным дизайном") {
  alert("Принято");
} else if (screensValue == "с анимациями") {
  alert("Принято");
} else {
  alert("К сожалению, с таким не работаем");
}

console.log(screensValue);

const responsive = prompt("Нужен ли респонсивный сайт? (да/нет)");
let isTrue = responsive === "да";

if (isTrue) {
  console.log("Нужен респонсивный сайт");
} else {
  console.log("Ненужен респонсивный сайт");
}

const service1 = prompt("Какой сервис нужен?");
console.log(service1);

const servicePrice1 = +prompt("Сколько это будет стоить?");
console.log(servicePrice1);

const service2 = prompt("Какой еще сервис тебе нужен?");
console.log(service2);

const servicePrice2 = +prompt("Сколько будет стоить этот второй сервис?");
console.log(servicePrice2);

const screenPrice = 10000;
let fullPrice = screenPrice + servicePrice1 + servicePrice2;
console.log(fullPrice);

let servicePercentPrice = fullPrice;

if (fullPrice < 0) {
  servicePercentPrice = "Что-то пошло не так";
} else if (fullPrice === 0) {
  servicePercentPrice = "Нужно больше золота";
} else if (fullPrice === 20000) {
  servicePercentPrice = "Еще чуть-чуть осталось до скидки в 5%";
} else if (fullPrice > 20000) {
  servicePercentPrice = Math.round(fullPrice - fullPrice * 0.05);
} else if (fullPrice === 50000) {
  servicePercentPrice = "Еще чуть-чуть осталось до скидки в 10%";
} else if (fullPrice > 50000) {
  servicePercentPrice = Math.round(fullPrice - fullPrice * 0.1);
} else {
  servicePercentPrice = "Скидка не предусмотрена";
}
console.log(servicePercentPrice);

let allServicePrices;
let getAllServicePrices = function () {
  return servicePrice1 + servicePrice2;
};

allServicePrices = getAllServicePrices();
console.log(allServicePrices);

function getFullPrice() {
  return allServicePrices + screenPrice;
}

fullPrice = getFullPrice();
console.log(fullPrice);

function getTitle(title) {
  return title[0].toUpperCase() + title.slice(1).toLowerCase();
}
titleProject = getTitle(titleProject);
console.log(titleProject);

function getServicePercentPrices() {
  if (fullPrice < 0) {
    return "Что-то пошло не так";
  } else if (fullPrice === 0) {
    return "Нужно больше золота";
  } else if (fullPrice === 20000) {
    return "Еще чуть-чуть осталось до скидки в 5%";
  } else if (fullPrice > 20000) {
    return Math.round(fullPrice - fullPrice * 0.05);
  } else if (fullPrice === 50000) {
    return "Еще чуть-чуть осталось до скидки в 10%";
  } else if (fullPrice > 50000) {
    return Math.round(fullPrice - fullPrice * 0.1);
  } else {
    return "Скидка не предусмотрена";
  }
}

servicePercentPrice = getServicePercentPrices();
console.log(servicePercentPrice);

function getRollbackMessage() {
  if (typeof servicePercentPrice === "number") {
    return fullPrice - servicePercentPrice;
  } else {
    return "Скидка не предусмотрена";
  }
}

console.log(getRollbackMessage());
