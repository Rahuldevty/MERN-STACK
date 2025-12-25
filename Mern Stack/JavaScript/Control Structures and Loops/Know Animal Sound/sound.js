function check(){
    const soundtxt=document.getElementById('anim1')
    sound=soundtxt.value
    let message=''
    if (sound=="dog"){
        message="Woof! Woof"
    }else if (sound=="cat"){
        message="MEOW, MEOW"
    }else{
        message="Unfamiliar Sound"
    }
    const msg1=document.createElement("p")
    msg1.textContent=message
    document.getElementById("result").appendChild(msg1)
}