// // Get Attributes

let div=document.querySelector("div");
console.log(div);

let id =div.getAttribute("id");
console.log(id);

let name =div.getAttribute("name");
console.log(name);  

// Set Attribute  
let para = document.querySelector("p");
para.setAttribute("class", "newclass");
console.log(para.getAttribute("class"));


// Style

let divStyle = document.querySelector("div");
// console.log(divStyle.style);
// chnange the bg color using js access
divStyle.style.backgroundColor = "yellow"; 

// Insert Elements

let newBtn = document.createElement("button");
newBtn.innerText = "Button after list-append";
console.log(newBtn);
// adding button at end of list 
let divb = document.querySelector("#Insertelement");
divb.append(newBtn);

// adding button at start of list
let newBtn2 = document.createElement("button");
newBtn2.innerText = "Button before list-prepend";
divb.prepend(newBtn2);

// adding button before the node but outside the node
let newBtn3 = document.createElement("button");
newBtn3.innerText = "Button before list-insertBefore";
divb.before(newBtn3);
// adding button after the node but outside the node
let newBtn4 = document.createElement("button");
newBtn4.innerText = "Button after list-insertAfter";    
divb.after(newBtn4);

// remove an element

let paradelete = document.querySelector("p");
paradelete.remove();