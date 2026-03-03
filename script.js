const display = document.getElementById("display");

function appendToDisplay(input){
  display.value += input;
}
function clearDisplay(){
  display.value = "";
}
function deleteLast(){
    display.value = display.value.slice(0,-1);
}
function negativeNumber(){
  display.value = display.value *= -1;
}
function percent(){
  let currentValue = display.value;
  let result = currentValue / 100;
  display.value = result;
}
function calculate(){
  try {
    display.value = eval(display.value);
  }
  catch(error){
    display.value = "Error";
  }
}