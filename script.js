const LOWERCASE = "abcdefghijklmnopqrstuvwxyz";
const UPPERCASE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const NUMBERS = "0123456789";
const SYMBOLS = "!@#$%^&*()-_=+[]{};:,.?";

const lengthInput = document.querySelector("#length");
const generateBtn = document.querySelector("#generator");
const message = document.querySelector(".message");
const firstPassword = document.querySelector("#first-pass");
const secondPassword = document.querySelector("#second-pass");
const uppercaseBox = document.querySelector("#uppercase");
const numbersBox = document.querySelector("#numbers");
const symbolsBox = document.querySelector("#symbols");

function generatePassword(length, chars) {
  let password = "";
  for (let i = 0; i < length; i++) {
    password += chars[getRandomIndex(chars.length)];
  }
  return password;
}

function getRandomIndex(max) {
  const numbers = new Uint32Array(1);
  crypto.getRandomValues(numbers);
  return numbers[0] % max;
}

function getAllowedChars() {
  let chars = LOWERCASE;
  if (uppercaseBox.checked) chars += UPPERCASE;
  if (numbersBox.checked) chars += NUMBERS;
  if (symbolsBox.checked) chars += SYMBOLS;

  return chars;
}

generateBtn.addEventListener("click", () => {
  const allChars = getAllowedChars();
  const length = Number(lengthInput.value);

  if (length < 8 || length > 64) {
    message.textContent = "length should be from 8 - 64";
    return;
  }
  message.textContent = "";
  firstPassword.textContent = generatePassword(length, allChars);
  secondPassword.textContent = generatePassword(length, allChars);
});

async function copyPassword(password) {
  if (password === "") return;

  await navigator.clipboard.writeText(password);
  message.textContent = "Copied!";
}
firstPassword.addEventListener("click", () =>
  copyPassword(firstPassword.textContent),
);
secondPassword.addEventListener("click", () =>
  copyPassword(secondPassword.textContent),
);
