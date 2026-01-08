let mode = document.querySelector("#mode");
let currentmode = "Light";
mode.addEventListener("click",()=>{
    if(currentmode==="Light"){
        currentmode="Dark";
        document.querySelector("body").style.backgroundColor="black";
    }else{
        currentmode="Light";
        document.querySelector("body").style.backgroundColor="white";

    }
    console.log("Current mode is "+currentmode);
})