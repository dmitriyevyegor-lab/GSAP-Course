// Объявленные изменяемые переменные
let titleProject;
let screenPrice;
let screensValue;
let serviceName;
let responsive;





// Функция преобразует первую букву в строке к верхнему регистру
function getTitle(title) {
  return title[0].toUpperCase() + title.slice(1).toLowerCase();
}






// Функция для проверки на "number"
function checkingNumbers(number) { 
  const parsedNumber = parseFloat(number);
  
  if(!isFinite(parsedNumber)) {
    alert("Вы введли некоректное число!")
    return null
  }
  return parsedNumber
}






// Функция, которая собирает основную информацию о сайте
function asking() {
  titleProject = prompt("Название проекта?");
  titleProject = getTitle(titleProject); // Забирает значение с переменной titleProject для функции по приобразованию буквы в верхний регистр
  console.log(titleProject);


  screensValue = prompt(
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


  screenPrice = +prompt ("Введите цену за одну страницу"); //функция для вывода цены за одну страницу

  
  responsive = prompt("Нужен ли респонсивный сайт? (да/нет)");
let isTrue = responsive === "да";

if (isTrue) {
  console.log("Нужен респонсивный сайт");
} else {
  console.log("Ненужен респонсивный сайт");
}
}

asking()

while (
  screenPrice === null ||
  screenPrice.trim === "" ||
  checkingNumbers(screenPrice) === null
) {
  screenPrice = prompt ("Сколько это будет стоить? (Только цифры!)");
}

screenPrice = checkingNumbers(screenPrice);





// Функция для сбора информации по дополнительным предложениям
const getAllServicePrices = function() {
  let additionalinalPrice = 0; //переменная для хранения суммы servicePrice
  
  for (let i = 0; i < 2; i++){
    serviceName = prompt ("Какой дополнительный сервис нужен?")

    let = servicePrice = +prompt ("Сколько это будет стоить?")

    while ( //поверка коректного ввода данных
      servicePrice === null ||
      servicePrice.trim === "" ||
      checkingNumbers(servicePrice) === null
    ) {
      servicePrice = +prompt ("Сколько это будет стоить? (Только цифры!)")
    }

    servicePrice = checkingNumbers(servicePrice)

    additionalinalPrice += servicePrice
  }

  return additionalinalPrice;
}






let fullPrice = screenPrice + getAllServicePrices();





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





function getRollbackMessage() {
  if (typeof servicePercentPrice === "number") {
    return fullPrice - servicePercentPrice;
  } else {
    return "Скидка не предусмотрена";
  }
}





// Вызов функций
servicePercentPrice = getServicePercentPrices();
screenPrice = checkingNumbers(screenPrice);





// Вызов в консоль
console.log(screensValue);
console.log(serviceName);
console.log(fullPrice);
console.log(servicePercentPrice);
console.log(getRollbackMessage());