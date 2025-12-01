// let arr = ["orange","apple","banana","orange","orange","apple","banana"];

// const result = arr.reduce((acc,curr)=>{

//     if(acc.hasOwnProperty(curr))
//         acc[curr]++;

//     else
//     acc[curr]=1;
// return acc;

// },{})
// console.log(result);


// const arr =[10,20,30,40,50];

// const result = arr.reduce((acc,curr)=>{
//     acc=acc+curr;
//     return acc;

// },0 )
// console.log(result);




// set 

// const set = new Set([10,20,80,45]);

let set1= new Set([12,43,56,7])
// let set2 = new Set([...set,...set1])
// // console.log(set)

// // set.clear();
// console.log(set2)


// let arr =[10,30,24,56]
// const set =new Set(arr);
// console.log(set)


for(let value of set1){
    console.log(value)
}