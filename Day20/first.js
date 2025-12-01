// function timing(){



// const timer=document.getElementById('root');
// const now = new Date();
// const IndianTime =now.toLocaleTimeString();
// timer.innerHTML= IndianTime;
// }

// setInterval(timing,1000);

// const timer=document.getElementById('root');
// timer.style.fontSize="200px";
// timer.style.display="flex";
// timer.style.justifyContent="center";
// timer.style.alignItems="center";
// timer.style.height="100vh"


//************************ */ query selector

// const id = document.querySelector('#first');
// id.innerHTML="dev patel";  

// const id2 = document.querySelector('.header2');
// id2.style.backgroundColor ="red";


// ***********************how to iterate over Node list


// const obj =document.querySelectorAll('.header1')

 // 1: obj.forEach((val)=>{
    // console.log(val)
    // })

// // 2: for (let val of obj)
// {
//     console.log(val)
// }

// 3:  for (i=0 ; i<Object.length;i++)
//     console.log(obj[0])


//*************** */ select by tag name 

// const obj = document.getElementsByTagName('h1');
// console.log(obj);


// const list = document.querySelector('li');
// console.log(list.parentElement);
// console.log(list.parentNode);


const list = document.querySelector('ul');
console.log(list);
console.log(list.childNodes);
console.log(list.firstChild);
console.log(list.lastChild);
console.log(list.firstElementChild);

