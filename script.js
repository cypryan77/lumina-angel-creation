const form = document.querySelector(".reflection-form");
const input = document.querySelector("#reflection-word");
const output = document.querySelector(".reflection-output");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const word = input.value.trim() || "Hope";
  const cleanWord = word.replace(/[<>]/g, "");
  output.textContent = `${cleanWord} is already a kind of light.`;
  input.value = cleanWord;
});
