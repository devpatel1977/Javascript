const form=document.querySelector('form')

// form.addEventListener('click',(event)=>{
//     console.log(event.target.value)
// })


// form.addEventListener('input',(event)=>{
//     console.log(event.target.value)
// })



// form.addEventListener('change',(event)=>{
//     console.log(event.target.value)
// })


// form.addEventListener('focusin',(event)=>{
//     console.log(event.target.value)
// })


form.addEventListener('submit',(event)=>{


//   const first=document.getElementById("first")
//  console.log(first.value);


//  const result=document.getElementById('result');
//  result.innerText = `${first.value} is a good`;
// document.body.append(result)
// })



const data = new FormData(form);
// console.log(Array.from(data.values()));
// console.log(Array.from(data.keys()));

// for (let key of data.keys())
//     console.log(key);


// for (let key of data.entries())
//     console.log(key);

for (let [key,value] of data.entries())
    console.log(key,value);

// for (let key of data.value())
//     console.log(key)
}) 