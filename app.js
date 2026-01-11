const display = document.querySelector(".displayText")

let valueStored = '';
let resultJustCalculated = false;

function operate(){
if (valueStored.includes("+")) {
  let numbers = valueStored.split("+")
  result = parseFloat(numbers[0]) + parseFloat(numbers[1])
}
else if (valueStored.includes("-")) {
  let numbers = valueStored.split("-")
  result = parseFloat(numbers[0]) - parseFloat(numbers[1])
}
else if (valueStored.includes("*")) {
  let numbers = valueStored.split("*")
  result = parseFloat(numbers[0]) * parseFloat(numbers[1])
}
else if (valueStored.includes("/")) {
  let numbers = valueStored.split("/")
  if (parseFloat(numbers[1]) === 0)
  result = "Error, division by 0"
  else {
  result = parseFloat(numbers[0]) / parseFloat(numbers[1])
}}
valueStored = Number(result)
display.textContent = valueStored
resultJustCalculated = true;}

document.querySelectorAll(".buttonContainer").forEach(button => {
    button.addEventListener("click", (e) => {
        if (resultJustCalculated) {
            valueStored = e.target.textContent;
            resultJustCalculated = false;}
        else if (Number(valueStored) === 0)
            valueStored = e.target.textContent;
        else
        valueStored += e.target.textContent;
        display.textContent = valueStored;
    });
});

document.querySelectorAll(".operators").forEach(button => {
    button.addEventListener("click", (e) => {
        let nouveauOperateur = e.target.textContent;
        if (valueStored.includes("+") || 
            valueStored.includes("-") || 
            valueStored.includes("*") || 
            valueStored.includes("/")) {
            operate(); 
        }
        valueStored += nouveauOperateur;
        display.textContent = valueStored;
        resultJustCalculated = false; 
    });
});




const buttonequal = document.querySelector(".buttonequal")

buttonequal.addEventListener("click", operate)
  
const buttonClear = document.querySelector(".buttonClear")

buttonClear.addEventListener("click", (e) => {
        valueStored="0";
        display.textContent = 0;
        resultJustCalculated = false;
    });

