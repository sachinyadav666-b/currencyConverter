const base_url = 
    "https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies"

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector('button')
const fromCurr = document.querySelector('.from select')
const toCurr = document.querySelector('.to select')

console.log(fromCurr.children);

const msg = document.querySelector('.msg')
// console.log(fromCurr);
// console.log(dropdowns);

let i = 0;

for (let select of dropdowns) {
    for (currCode in countryList) {
        // console.log();
        let newOption = document.createElement('option');
        newOption.innerText = currCode;
        newOption.value = currCode;
        if(select.name === "from" && currCode === "USD") {
            newOption.selected = "selected"
        } else if(select.name === "to" && currCode === "INR") {
            newOption.selected = "selected"
        }
        select.append(newOption);
    }

    select.addEventListener("change", (evt) => {
        updateFlag(evt.target);
        // console.log(evt.target.value.toLowerCase());

        
    })

}

const updateFlag = (element) => {
    console.log(element);
    let currCode = element.value;
    // console.log(currCode);
    let countryCode = countryList[currCode];
    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
    let img = element.parentElement.querySelector('img');
    img.src = newSrc;
    // msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
};


const updateExchangeRate = async () => {
    let amount = document.querySelector(".amount input");
    let amtVal = amount.value;
    if (amtVal === "" || amtVal < 1) {
      amtVal = 1;
      amount.value = "1";
    }
    const URL = 'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/eur.json';
    // console.log(URL);
    let response = await fetch(URL);
    let data = await response.json();
    const eurKeys = Object.keys(data.eur);
    const eurValues = Object.values(data.eur);
    // console.log(eurKeys);
    // console.log(eurValues);
    // console.log(toCurr.value.toLowerCase());
    let slctValue;
    fromCurr.addEventListener("change", (evt) => {
        slctValue = evt.target.value.toLowerCase();
        console.log(slctValue);
     })
     let slctValue2;
     toCurr.addEventListener("change", (evt) => {
         const slctValue2 = evt.target.value.toLowerCase();
         console.log(slctValue2);
     })

     console.log(data.eur);
   
    
    
    const rate = 83.93;
    console.log(rate);
  
    let finalAmount = amtVal * rate;
    msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
  };

btn.addEventListener("click", (evt) => {
    evt.preventDefault();
    updateExchangeRate();
});

window.addEventListener("load", () => {
    updateExchangeRate();
  });