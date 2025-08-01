
let minutes=0;
let seconds=0
let hours=0;
let intervalId;

function count(){
intervalId=setInterval(()=>{
    seconds+=1;
    if(seconds==60){
        minutes+=1;
        seconds=0;
    }
    if(minutes==60){
        hours+=1;
        minutes=0;
    }
    if(hours==24){
        hours=0;
    }

document.getElementById('sec').innerHTML=seconds
document.getElementById('minute').innerHTML=minutes
document.getElementById('hour').innerHTML=hours

},1000);
}




function stopcount(){
    clearInterval(intervalId)
    }
    document.getElementById('start').addEventListener('click',count)
      
    document.getElementById('stop').addEventListener('click',stopcount)
