/* eslint-disable no-console */
console.log("start");

const root = document.getElementById("root");

console.log(root);

const start = Date.now();

while (Date.now() - start < 1000) {
  /* empty */
}
console.log("Скрипт закончил блокировать поток");

console.log("end");
