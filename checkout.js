const query= window.location.search;
const PARAMS= new URLSearchParams(query);

function processData(){

    let bleach1= 200;
    let chloroform1= 350;

    let username= PARAMS.get("username");
    document.getElementById("greetings").innerText=`Hello, ${username}!`;

    let bleach= PARAMS.get("bleach");
    document.getElementById("bleach").innerText= `The amount of bleach you are buying is ${bleach}.`;

    let chloroform= PARAMS.get("chloroform");
    document.getElementById("chloroform").innerText= `The amount of chloroform you are buying is ${chloroform}.`;

    let money= PARAMS.get("money");
    document.getElementById("money").innerText= `The amount of money you have is ${money}.`;

    let totalCost= (bleach + chloroform);
    let change= money - totalCost;

    
    document.getElementById("change").innerText= `Your amount of change is ${change} . If change is negative you need to pay more money.`;
    

}