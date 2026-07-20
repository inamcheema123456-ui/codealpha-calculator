const display = document.getElementById("display");
const previous = document.getElementById("previous-calculation");
const historyList= document.getElementById("history-list");
const themeBtn = document.getElementById("theme-toggle");

function appendValue(value){
    display.value+= value;
}

function clearDisplay(){
    display.value =  "";
}

function deleteLast(){
    display.value= display.value.slice(0,-1);
}

function calculateResult(){
    try{
        let expression  = display.value;
        let result = eval(expression);
        previous.textContent = expression+ "=";
        display.value=result;
        let li = document.createElement("li");
        li.textContent = expression+ "=" +result;
        historyList.prepend(li);

}
catch{
    display.value ="Error";
}
}


function clearHistory(){
    historyList.innerHTML = "";
}

themeBtn.addEventListener("click",()=>{
    document.body.classList.toggle("dark");
})



document.addEventListener("keydown",(e)=>{
    if(!isNaN(e.key)||"+-*/.%".includes(e.key)){
        appendValue(e.key);

    }
    else if(e.key==="Enter")
        {
            calculateResult();
} else if(e.key==="Backspace")
        {
            deleteLast();
}
 else if(e.key==="Escape")
        {
            clearDisplay();
}


});