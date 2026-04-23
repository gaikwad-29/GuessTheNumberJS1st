// let num= Number+prompt("Enter a number");
// console.log(num);


// console.log(num);


const input =document.querySelector("input");
const button = document.querySelector("button");
const message = document.querySelector(".message");

let secretNumber=Math.floor(Math.random()*100)+1;

button.addEventListener("click",function(){
    let guess=Number(input.value);

if(guess>secretNumber){
message.textContent="Too High ⬆";
}
else if(guess<secretNumber){
message.textContent="Too Low ⬇"
}
else{
  message.textContent="Correct 🎉"
}
});