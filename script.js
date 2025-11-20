const inputEl = document.getElementById("input");
const errorEl = document.getElementById("error");
const input2 = document.getElementById("input2");
let errorTime;
let resultTime;

function updateResults() {
    if (inputEl.value <= 0 || isNaN(inputEl.value)) {
        errorEl.innerText = "Please enter a valid number!";
        setTimeout(() => {
            errorEl.innerText = "";
            inputEl.value = "";
        }, 2000);
        setTimeout(() => {
            input2.value = "";
        }, 1);
    } else {
        input2.value = (+inputEl.value / 12000).toFixed(2); 
        clearTimeout(resultTime);
        resultTime = setTimeout(() => {
            input2.value = "";
            inputEl.value = "";
        }, 10000)
    }

}
function updateResults2() {
    if (input2.value <= 0 || isNaN(input2.value)) {
        errorEl.innerText = "Please enter a valid number!";
        setTimeout(() => {
            errorEl.innerText = "";
            input2.value = "";
        }, 2000);
        setTimeout(() => {
            inputEl.value = "";
        }, 1);
    } else {
        inputEl.value = (+input2.value * 12000);
        clearTimeout(resultTime);
        resultTime = setTimeout(() => {
            input2.value = "";
            inputEl.value = "";
        }, 10000)
    }

}
inputEl.addEventListener("input", updateResults)
input2.addEventListener("input", updateResults2)