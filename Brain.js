const Display = document.querySelector('.Display');
const num = document.querySelectorAll('.num');
const operators = document.querySelectorAll('.operator');
let current = "";
let past = "";
let operator = "";
let result = "";
let op = "";
const equals = document.querySelector('.equals');
const clear = document.querySelector('.clear');

function calc(){
    let result="";
    let prev = parseFloat(past);
    let pres = parseFloat(current);

    switch(operator){
    case"+":
        result = prev+pres;
        break;
    case"-":
        result = prev-pres;
        break;
    case "x":
        result = prev*pres;
        break;
    case "/":
        result = prev/pres;
        break;
    }

    if (result == Infinity) {
      result = "Undefined";
    }

    Display.textContent = result;
    current = result;
    past = "";
    operator = "";
    op = "";
}

function clr(){
    current = "";
    past = "";
    operator = "";
    Display.textContent = "";
}

num.forEach(button => {
  button.addEventListener('click', () => {
    current += button.textContent;
    Display.textContent += button.textContent;
  });
});

operators.forEach(button => {
  button.addEventListener('click', () => {
    if (op != "") {
      calc();
    }
  });
});

operators.forEach(button => {
  button.addEventListener('click', () => {
    Display.textContent += button.textContent;
    operator = button.textContent;
    op = operator;
    past = current;
    current = "";
  });
});

equals.addEventListener('click', calc);
clear.addEventListener('click', clr); 


