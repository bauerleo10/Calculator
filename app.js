function add(a, b) {
    let c = a + b
    return c;
}

function substract(a, b) {
    let c = a - b
    return c;
}

function multiply(a, b) {
    let c = a * b
    return c;
}

function divide(a, b) {
    let c = a / b
    return c;
}

function operate(operator, a ,b){
    if (operator === "+") {
        return add(a,b)
    }
    if (operator === "-") {
        return substract(a,b)
    }
    if (operator === "*") {
        return multiply(a,b)
    }
    if (operator === "/") {
        return divide(a,b)
    }}
    
    
    
console.log(operate("/", 1, 3))