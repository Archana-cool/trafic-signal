let lights=["red","green","yellow"];
let current=0;
let timerValue=20;
function updateSignal(){
    document.getElementById("red").classList.remove("active");
    document.getElementById("yellow").classList.remove("active");
    document.getElementById("green").classList.remove("active");
    document.getElementById(lights[current]).classList.add("active");
    timerValue=20;
    document.getElementById("timer").textContent=timerValue;
}
setInterval(()=>{
    timerValue--;
    document.getElementById("timer").textContent=timerValue;
    if(timerValue<=0)
    {
        current=(current+1)%lights.length;
        updateSignal();
    }
},1000);
updateSignal();