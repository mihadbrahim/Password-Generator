const LOWERCASE = "abcdefghijklmnopqrstuvwxyz";
const UPPERCASE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const NUMBERS = "0123456789";
const SYMBOLS = "!@#$%^&*()-_=+[]{};:,.?";
const DEFAULT_LENGTH = 15;
const allChars = LOWERCASE + UPPERCASE + NUMBERS + SYMBOLS;

const generateBtn = document.querySelector("#generator");

const firstPassword = document.querySelector("#first-pass");
const secondPassword = document.querySelector("#second-pass");

function generatePassword(length) {
  let password = "";
  for (let i = 0; i < length; i++) {
    password += allChars[getRandomIndex(allChars.length)];
  }
  return password;
}

function getRandomIndex(max) {
  const numbers = new Uint32Array(1);
  crypto.getRandomValues(numbers);
  return numbers[0] % max;
}

generateBtn.addEventListener("click", () => {
  firstPassword.textContent = generatePassword(DEFAULT_LENGTH);
  secondPassword.textContent = generatePassword(DEFAULT_LENGTH);
});
