const displayValue = document.getElementById("value");


function DeleteValue() {
    displayValue.value = "";
}

function appendValue(value) {
    displayValue.value += value; 
}

function calculate() {
    displayValue.value = eval(displayValue.value);
}

console.log('submit')