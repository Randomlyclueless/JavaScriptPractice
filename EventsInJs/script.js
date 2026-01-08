// select first button
let btn1 = document.querySelector("button");

// click event
btn1.onclick = function () {
    console.log("button was clicked");
    alert("hello");
};

// select second button
let btn2 = document.querySelectorAll("button")[1];

// double click event
btn2.ondblclick = function () {
    console.log("button was clicked two times");
    alert("Button clicked twice");
};

// select div
let box = document.querySelector("div");

// mouse over event
box.onmouseover = function () {
    console.log("you are inside div");
};


// EVENT OBJECT IN JS
let btnevent = document.querySelector("#btnevent");
btnevent.onclick=(e)=>{
    console.log(e.target);
    console.log(e.type);
    console.log(e.clientX);
    console.log(e.clientY);
}

// USE OF EVENT LISTENER 
let btneventlistener = document.querySelector("#btneventlistener");
btneventlistener.addEventListener("click",()=>{
    alert("Button clicked using event listener");
})