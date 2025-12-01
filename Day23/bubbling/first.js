const grandparent =document.getElementById('grandparent')
const parent =document.getElementById('parent')
const child =document.getElementById('child')



// event bubbling and event capturing
// defult event lisner bubbling hoy
// defult false hoy


child.addEventListener('click',(event)=>{
    console.log("child click");
    // console.log(event.target)
},false)


parent.addEventListener('click',(event)=>{
    console.log("parent click");
    // console.log(event.target)

},false)



grandparent.addEventListener('click',(event)=>{
    console.log("grand parent click");
    // console.log(event.target)

},false)


// addEventListener(frist_event,  Callback,  capture);
              // name  of event,    ()=>   , true or flase