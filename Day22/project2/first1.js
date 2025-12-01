document.body.addEventListener("click",(event)=>
{
   const circle= document.createElement('div');
   circle.className="circle";
   
   circle.textContent="Hi";
   const x= event.clientX;
   const y =event.clientY;

   circle.style.left =`${x-25}px`
   circle.style.top = `${y-25}px`

   
   
 

    const bg =["red","blue","green","white","yellow","orange"];
    circle.style.backgroundColor =bg[Math.floor(Math.random()*bg.length)]

    const bc =["dev","famous","manan","jaydev","yug","dhavanit"];
    circle.textContent = bc[Math.floor(Math.random()*bc.length)]

   document.body.appendChild(circle)

   setTimeout(()=>{
      circle.remove();
   },3000)
})