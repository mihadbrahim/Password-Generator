const LOWERCASE = "abcdefghijklmnopqrstuvwxyz";
const UPPERCASE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const NUMBERS = "0123456789";
const SYMBOLS = "!@#$%^&*()-_=+[]{};:,.?";
const allChars = LOWERCASE + UPPERCASE + NUMBERS + SYMBOLS;

const lengthInput = document.querySelector("#length");
const generateBtn = document.querySelector("#generator");
const message = document.querySelector(".message");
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
  const length = Number(lengthInput.value);

  if (length < 8 || length > 64) {
    message.textContent = "length should be from 8 - 64";
    return;
  }
  message.textContent = "";
  firstPassword.textContent = generatePassword(length);
  secondPassword.textContent = generatePassword(length);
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
