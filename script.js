let APIKEY = "205259b80f0718aaa48c96af";
let API = `https://v6.exchangerate-api.com/v6/${APIKEY}/latest/USD`;

const fromDropDown = document.getElementById("from-currency-select");
const toDropDown = document.getElementById("to-currency-select");
const resetBtn = document.getElementById("reset-button");
const amount = document.getElementById("amount");
const result = document.getElementById("result");
const convert = document.getElementById("convert-button");

resetBtn.addEventListener('click', ()=> resetPage());
// convert.addEventListener('click', convertCurrency());

function resetPage(){
    console.log("Resetting the page");
    amount.value = "";
    result.innerHTML = "";
}

// Create DropDown from the currencies array
currencies.forEach((currency)=> {
    const option = document.createElement("option");
    option.value = currency;
    option.text = currency;
    fromDropDown.add(option);
});

currencies.forEach((currency)=> {
    const option = document.createElement("option");
    option.value = currency;
    option.text = currency;
    toDropDown.add(option);
});

// Setting the default value
fromDropDown.value = "USD";
toDropDown.value = "PKR";

let convertCurrency = ()=>{
    // Create References
    console.log("clicked");
    const fromCurrency = fromDropDown.value;
    const toCurrency = toDropDown.value;

    // If amount input field is not empty 
    if(amount.value.length != 0){
        fetch(API)
        .then((resp)=> resp.json())
        .then((data)=> {
            console.log(data);
            let fromExchangeRate = data.conversion_rates[fromCurrency];
            let toExchangeRate = data.conversion_rates[toCurrency];

            const convertedAmount = ((amount.value) / fromExchangeRate) * toExchangeRate;
            result.innerHTML = `${amount.value} ${fromCurrency} = ${convertedAmount.toFixed(2)} ${toCurrency}`;
        })
    } else{
        alert("Please fill in the amount")
    }
}

convert.addEventListener('click',()=> convertCurrency());