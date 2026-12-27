const output = document.getElementById("output");
const copyBtn = document.getElementById("copyBtn");
const lengthInput = document.getElementById("length");
const lengthText = document.getElementById("lengthText");
const upperCheck = document.getElementById("upper");
const lowerCheck = document.getElementById("lower");
const numberCheck = document.getElementById("number");
const symbolCheck = document.getElementById("symbol");
const generateBtn = document.getElementById("generateBtn");
const msg = document.getElementById("msg");

const upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerChars = "abcdefghijklmnopqrstuvwxyz";
const numberChars = "0123456789";
const symbolChars = "!@#$%^&*()-_=+[]{}";

lengthInput.addEventListener("input", () => {
  lengthText.textContent = lengthInput.value;
});

function makePassword() {
  const length = Number(lengthInput.value);
  let pool = "";
  const mustInclude = [];

  if (upperCheck.checked) {
    pool += upperChars;
    mustInclude.push(upperChars[Math.floor(Math.random() * upperChars.length)]);
  }
  if (lowerCheck.checked) {
    pool += lowerChars;
    mustInclude.push(lowerChars[Math.floor(Math.random() * lowerChars.length)]);
  }
  if (numberCheck.checked) {
    pool += numberChars;
    mustInclude.push(numberChars[Math.floor(Math.random() * numberChars.length)]);
  }
  if (symbolCheck.checked) {
    pool += symbolChars;
    mustInclude.push(symbolChars[Math.floor(Math.random() * symbolChars.length)]);
  }

  if (pool === "") {
    output.value = "";
    msg.textContent = "Select at least one option.";
    return;
  }

  const chars = [...mustInclude];
  while (chars.length < length) {
    const pick = pool[Math.floor(Math.random() * pool.length)];
    chars.push(pick);
  }

  chars.sort(() => Math.random() - 0.5);
  output.value = chars.join("");
  msg.textContent = "";
}

generateBtn.addEventListener("click", makePassword);

copyBtn.addEventListener("click", () => {
  if (!output.value) return;
  navigator.clipboard.writeText(output.value);
  msg.textContent = "Copied!";
});

makePassword();