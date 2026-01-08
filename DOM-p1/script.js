// Q1 Concatinating sentences
let greeti = document.getElementById("greeting"); 
console.dir(greeti.innerText);
greeti.innerText = greeti.innerText + " From Apna College";

// Q2
let boxR = document.getElementsByClassName("box");
// console.dir(boxR[0].innerText+" from sentence 1");
// console.dir(boxR[1].innerText+" from sentence 2");
// console.dir(boxR[2].innerText+" from sentence 3");

// // EASY SOLUTION
// boxR[0].innerText = boxR[0].innerText + " from sentence 1";
// boxR[1].innerText = boxR[1].innerText + " from sentence 2";
// boxR[2].innerText = boxR[2].innerText + " from sentence 3";
   
// solution

let divs=document.querySelectorAll(".box");
let idx=1;
for(div of divs){
    div.innerText = `new unique value ${idx}`;
    idx++;
}