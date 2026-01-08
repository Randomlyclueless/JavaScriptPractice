const URL = "https://official-joke-api.appspot.com/random_joke";
const factpara = document.querySelector("#facts");
const btn = document.querySelector("#btn");

// code using async await

const getFacts = async () => {
    console.log("Fetching joke...");
    
    let response = await fetch(URL);
    let data = await response.json();

    console.log(data);
    // the  joke has 2 parts setup i.e question and punchline the ans so we have to print it like this
    factpara.innerText = `${data.setup} — ${data.punchline}`;
};


// code using promise chain

// function getFacts(){
//     fetch(URL)
//     .then((response)=>{
//         return response.json();
//     })
//     .then((data=>{
//         console.log(data);
//         factpara.innerText = `${data.setup} — ${data.punchline}`;
//     }));
// }


btn.addEventListener("click", getFacts);
