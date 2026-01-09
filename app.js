const display = document.querySelector(".displayText")

let valueStored = '';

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
display.textContent = valueStored}

document.querySelectorAll(".buttonContainer").forEach(button => {
    button.addEventListener("click", (e) => {
        valueStored += e.target.textContent;
        display.textContent = valueStored;
    });
});

document.querySelectorAll(".operators").forEach(button => {
    button.addEventListener("click", (e) => {
        valueStored = valueStored.toString();
        if (valueStored.includes("+") || 
            valueStored.includes("-") || 
            valueStored.includes("*") || 
            valueStored.includes("/"))
            return operate() + (display.textContent = valueStored+= e.target.textContent);
        else{
        valueStored += e.target.textContent;
        display.textContent = valueStored;
    }});
});




const buttonequal = document.querySelector(".buttonequal")

buttonequal.addEventListener("click", operate)
  
const buttonClear = document.querySelector(".buttonClear")

buttonClear.addEventListener("click", (e) => {
        valueStored="";
        display.textContent = 0;
    });

