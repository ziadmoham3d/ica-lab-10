const countEl = document.querySelector("#order-count");
const addBtn = document.querySelector("#add-btn");
const serveBtn = document.querySelector("#serve-btn");
const closeBtn = document.querySelector("#close-btn");
const board = document.querySelector("#board");

let count = 0;

console.log(countEl);
addBtn.addEventListener("click", function () {
  count = count + 1;
  countEl.textContent = count;

  if (count >= 5) {
    countEl.style.color = "crimson";
  } else {
    countEl.style.color = "black";
  }
});
serveBtn.addEventListener("click", function () {
  if (count > 0) {
    count = count - 1;
  }

  countEl.textContent = count;

  if (count >= 5) {
    countEl.style.color = "crimson";
  } else {
    countEl.style.color = "black";
  }
});
closeBtn.addEventListener("click", function () {
  board.classList.toggle("closed");
});
const specialBtn = document.querySelector("#special-btn");
const specialName = document.querySelector("#special-name");
const specialImg = document.querySelector("#special-img");

specialBtn.addEventListener("click", async function () {

  const response = await fetch(
    "https://www.themealdb.com/api/json/v1/1/random.php"
  );

  const data = await response.json();

  const meal = data.meals[0];

  specialName.textContent = meal.strMeal;

  specialImg.src = meal.strMealThumb;

});