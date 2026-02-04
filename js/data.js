const textOne = "Vladyslav";
const textTwo = "Buianov";
const resultOne = (textOne !=="" && textTwo !== "") ? "Обидва поля заповнені" : "Не всі поля заповнені"
console.log(resultOne);
const numOne = Math.random() * (10 - 1) + 1;
const numTwo = Math.random() * (9 - 1) + 1;
const numResult = numOne + numTwo;
const resultTwo = (numResult > 10) ? "Сума більша за 10" : "Сума менша або дорівнює 10";
const comment = "I love JavaScript";
const resultThree = (comment.includes("JavaScript") === true) ? "Текст містить слово JavaScript" : "Текст не містить слово JavaScript";
console.log(resultThree);
const randomNum = Math.random() * (20 - 1) + 1;
const resultFour = (randomNum > 10 && randomNum < 20) ? "Число входить в діапазон від 10 до 20" : "Число не входить в діапазон від 10 до 20";
console.log(resultFour);
const userName = "VladyUK03";
const userMail = "vitbuianov.20130225@gmail.com"
const userPassWord = "Vlady1234#"
const resultFive = (userName.length >= 3 && userMail.includes("@", ".") && userPassWord.length >= 6) ? "Перенаправлення на іншу сторінку" : "Помилка: неправильне заповнення";
console.log(resultFive);