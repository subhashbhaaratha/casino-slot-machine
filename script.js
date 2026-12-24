let value1 = document.getElementById('value1')
let value2 = document.getElementById('value2')
let value3 = document.getElementById('value3')
let btnStart = document.getElementById('btnStart')
let btnStop = document.getElementById('btnStop')
let playResult = document.getElementById('playResult')
let values = ['🤩', '🤣', '😁', '😀' , '😡', '😎', '😇']



function getRandomValue(){
    return values[Math.floor(Math.random() * values.length)]
}
let animationId ;
function updateAnimation(delay){
    if(animationId !== null)
    {
        clearInterval(animationId)
    }

    animationId = setInterval(()=>{

    value1.innerText = getRandomValue();
    value2.innerText = getRandomValue();
    value3.innerText = getRandomValue();

}, delay)
}
updateAnimation(1000);
btnStart.onclick = ()=>{
    playResult.innerText = 'Playing...' ;
    value1.style.animation = '' ;
    value2.style.animation = '' ;
    value3.style.animation = '' ;
    document.documentElement.style.setProperty('--speed',4)
    updateAnimation(300)
    
} ;
btnStop.onclick = ()=>{

    clearInterval(animationId) ;
    animationId = null ;
    value1.style.animation = 'none' 
    value2.style.animation = 'none' 
    value3.style.animation = 'none' 
    if(value1.innerText === value2.innerText && value2.innerText === value3.innerText)
    {
        playResult.innerText = 'You win' ;
    }
    else
    {
        playResult.innerText = 'Try again' ;
    }
} ;
