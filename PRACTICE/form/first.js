// const origanal_answer = ["Rome","4"];

const origanal_answer ={
q1 :"Rome",
q2 : "4",
}



const form =document.getElementById('quizForm')

form.addEventListener('submit',(event)=>
{
    event.preventDefault();

   const data= new FormData(form);

let result = 0;
for(let [key,value] of data.entries())
{
    if(value!=origanal_answer[key]){
        result--;
    //    console.log(result*5);
    // re*5; 
    }
    if(value===origanal_answer[key])
        result++;
}
//    const answer = Array.from(data.values());

// //    console.log(answer); 
// let result = 0;

// for(let i=0;i<answer.length;i++)
//     {
//     if(answer[i]==origanal_answer[i])
        
//      result++;  
// }
// console.log(result);
const out = document.getElementById('out');
out.innerText=`${result} out of 2`;
document.getElementById('container').append('out')
})