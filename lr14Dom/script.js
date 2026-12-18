// Завдання 2. Динамічна зміна тексту
const dynamicHeading = document.getElementById("dynamicHeading");
const changeTextBtn = document.getElementById("changeTextBtn");

let isChanged = false;

changeTextBtn.addEventListener("click", () => {
  if (!isChanged) {
    dynamicHeading.textContent = "Текст успішно змінено!";
    dynamicHeading.style.color = "#2563eb";
    dynamicHeading.style.fontSize = "28px";
    isChanged = true;
  } else {
    dynamicHeading.textContent = "Початковий заголовок";
    dynamicHeading.style.color = "#1f2937";
    dynamicHeading.style.fontSize = "20px";
    isChanged = false;
  }
});

// Завдання 3. Робота з полем введення та валідація
const nameInput = document.getElementById("nameInput");
const greetBtn = document.getElementById("greetBtn");
const clearBtn = document.getElementById("clearBtn");
const greetingMessage = document.getElementById("greetingMessage");

greetBtn.addEventListener("click", () => {
  const userName = nameInput.value.trim();

  if (userName === "") {
    greetingMessage.textContent = "Помилка: введіть ім'я!";
    greetingMessage.style.color = "red";
  } else {
    greetingMessage.textContent = `Привіт, ${userName}!`;
    greetingMessage.style.color = "green";
  }
});

clearBtn.addEventListener("click", () => {
  nameInput.value = "";
  greetingMessage.textContent = "";
  nameInput.focus();
});