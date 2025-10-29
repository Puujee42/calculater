const inEl1 = document.getElementById("input1");
const inEl2 = document.getElementById("input2");
const addBtn = document.getElementById("plus");
const subBtn = document.getElementById("minus");
const mulBtn = document.getElementById("multiply");
const divBtn = document.getElementById("divider");
const resEl = document.getElementById("result");
const ansEl = document.getElementById("result-value");
const calcBtn = document.getElementById("calculate");
addBtn.addEventListener("click", () => {
    const answer = Number(inEl1.value) + Number(inEl2.value);
    ansEl.textContent = answer;
})
subBtn.addEventListener("click", () => {
    const answer = Number(inEl1.value) - Number(inEl2.value);
    ansEl.textContent = answer;
})
mulBtn.addEventListener("click", () => {
    const answer = Number(inEl1.value) * Number(inEl2.value);
    ansEl.textContent = answer;
})
divBtn.addEventListener("click", () => {
    const answer = Number(inEl1.value) / Number(inEl2.value);
    ansEl.textContent = answer;
})