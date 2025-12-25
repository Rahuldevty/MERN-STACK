const startCountDown=()=>{
    const timeinput=document.getElementById('time1').value;
    const timerdisplay=document.getElementById('timer');
    const timeRemaining=parseInt(timeinput)
    if(isNaN(timeRemaining)|| timeRemaining<=0){
        timerdisplay.textContent="Please enter a valid number";
    }
    timerdisplay.textContent=`Time Left ${timeRemaining} seconds`;
    for (let i=timeRemaining;i>=0;i--){
        (function(count){
            setTimeout(()=>{
                if(count>0){
                    timerdisplay.textContent=`Time Left ${count} seconds`;

                }else{
                    timerdisplay.textContent="Time's up";
                }
            },(timeRemaining-count)*1000)
        })(i)
    } 

    
}
document.getElementById('start1').addEventListener('click',startCountDown)