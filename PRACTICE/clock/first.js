// let clockInterval;

// function updateClock() {
//     const now = new Date();
//     console.log(now)

//     const hours = String(now.getHours()).padStart(2, '0');
//     const minutes = String(now.getMinutes()).padStart(2, '0');
//     const seconds = String(now.getSeconds()).padStart(2, '0');
//     document.getElementById("clock").textContent = `${hours}:${minutes}:${seconds}`;
// }

// function startClock() {
//     if (!clockInterval) {
//         updateClock();
//         clockInterval = setInterval(updateClock, 1000);
//     }
// }

// function stopClock() {
//     clearInterval(clockInterval);
//     clockInterval = null;
// }

// // const now = new Date();
// //     console.log(now)


let dev;
function first(){
    const now = new Date();
    const hour =now.getHours();
    const min = now.getMinutes();
    const sec = now.getSeconds();
    document.getElementById('clock').textContent = `${hour}:${min}:${sec}`;


}


function startClock(){
    if(!dev){
        first();
        dev= setInterval(first,1000);
    }
}
   
function stopClock(){
    clearInterval(dev);
    dev = null;

}